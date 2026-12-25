/**
 * Limited-time offer buttons (Baileys 7.3.0 parity). WhatsApp broke plain
 * copy-code buttons; the official clients now attach a `limited_time_offer`
 * card to a native-flow button's `buttonParamsJson`, and every platform
 * renders it: a real offer card with the promo text (and optional link), a
 * one-tap copy code and a live countdown.
 */
export interface WaLimitedTimeOfferInput {
    /** Offer card text. */
    readonly text: string
    /** Link the card opens. Sent as an empty string when omitted. */
    readonly url?: string
    /** Code one tap copies. */
    readonly copyCode?: string
    /** Countdown deadline (ms since epoch). */
    readonly expirationTimeMs?: number
}

/**
 * Merges a `limited_time_offer` payload into a native-flow button's params
 * JSON, the way WA Web serializes it. A non-object or invalid base JSON is
 * ignored and rebuilt from the offer alone.
 */
export function applyLimitedTimeOfferToButtonParams(
    buttonParamsJson: string | undefined,
    offer: WaLimitedTimeOfferInput
): string {
    const offerPayload: Record<string, unknown> = {
        text: offer.text,
        url: offer.url ?? ''
    }
    if (offer.copyCode !== undefined) {
        offerPayload.copy_code = offer.copyCode
    }
    if (offer.expirationTimeMs !== undefined) {
        offerPayload.expiration_time = offer.expirationTimeMs
    }
    let baseParams: Record<string, unknown> = {}
    if (buttonParamsJson) {
        try {
            const parsed: unknown = JSON.parse(buttonParamsJson)
            if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
                baseParams = parsed as Record<string, unknown>
            }
        } catch {
            // ignora JSON de parâmetros que não é um objeto
        }
    }
    return JSON.stringify({ ...baseParams, limited_time_offer: offerPayload })
}
