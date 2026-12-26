import {
    type BinaryNode,
    getNodeChildren,
    getNodeChildrenByTag,
    getNodeTextContent
} from '@eduh_dev021/wappmeow/transport'
import { bytesToBase64 } from '@eduh_dev021/wappmeow/util'

import type { RelayData, RelayEndpoint } from '../types.js'

/** A relay advertises its transport endpoints under `te` or `te2`, never both. */
const RELAY_ENDPOINT_TAGS = ['te2', 'te'] as const

/** 4 address bytes + a big-endian u16 port. */
const IPV4_ENDPOINT_BYTES = 6

/** 16 address bytes + a big-endian u16 port. */
const IPV6_ENDPOINT_BYTES = 18

/** An IPv4 block followed by an IPv6 block: one relay reachable over both families. */
const DUAL_STACK_ENDPOINT_BYTES = IPV4_ENDPOINT_BYTES + IPV6_ENDPOINT_BYTES

/* Limite de índices aceitos nas tabelas de credenciais: o relay não é confiável, então um
   id gigante não pode forçar uma alocação arbitrariamente grande. */
const MAXIMO_TOKENS_RELAY = 64

function parseFlagAttr(value: string | undefined): boolean | undefined {
    if (value === undefined) return undefined
    return value === '1' || value === 'true'
}

/* Uma tabela de credenciais do relay (<token> ou <auth_token>): o atributo id escolhe o
   slot e, sem id, o nó ocupa o próximo slot livre (spec WACRG, relay-candidates). Slots
   nunca enviados ficam ausentes, então um índice que aponta para um deles não acha nada. */
function lerTabelaIndexada(
    conteudo: readonly BinaryNode[],
    tag: string
): {
    textos: (string | undefined)[]
    brutos: (Uint8Array | undefined)[]
    recebidos: number
} {
    const textos: (string | undefined)[] = []
    const brutos: (Uint8Array | undefined)[] = []
    let recebidos = 0
    for (const rcNode of conteudo) {
        if (rcNode.tag !== tag || !rcNode.content) continue
        const idLido = rcNode.attrs?.id
        let indice: number
        if (idLido !== undefined && idLido !== '') {
            const numero = parseInt(idLido, 10)
            if (!Number.isSafeInteger(numero) || numero < 0 || numero >= MAXIMO_TOKENS_RELAY) {
                continue
            }
            indice = numero
        } else {
            indice = textos.length
        }
        while (textos.length <= indice) {
            textos.push(undefined)
            brutos.push(undefined)
        }
        if (textos[indice] === undefined) recebidos++
        textos[indice] =
            rcNode.content instanceof Uint8Array
                ? bytesToBase64(rcNode.content)
                : String(rcNode.content)
        brutos[indice] = rcNode.content instanceof Uint8Array ? rcNode.content : undefined
    }
    return { textos, brutos, recebidos }
}

/** RFC 5952 text form: lowercase, leading zeroes dropped, longest zero run collapsed to `::`. */
function formatIpv6(bytes: Uint8Array): string {
    const groups = new Array<string>(8)
    let bestStart = -1
    let bestLen = 0
    let runStart = -1
    let runLen = 0

    for (let i = 0; i < 8; i++) {
        const value = (bytes[i * 2] << 8) | bytes[i * 2 + 1]
        groups[i] = value.toString(16)
        if (value === 0) {
            if (runStart < 0) runStart = i
            runLen++
            if (runLen > bestLen) {
                bestStart = runStart
                bestLen = runLen
            }
        } else {
            runStart = -1
            runLen = 0
        }
    }

    if (bestLen < 2) return groups.join(':')
    return `${groups.slice(0, bestStart).join(':')}::${groups.slice(bestStart + bestLen).join(':')}`
}

/**
 * Parses the `<relay>` descriptor out of a call ack, or out of its inner
 * `<call>` node.
 *
 * A dual-stack endpoint is one relay reachable over both families, so it
 * expands into two entries, IPv4 first, that share every non-address field.
 * The attributes of the `<relay>` node are copied onto every endpoint.
 */
export function parseRelayFromAck(
    ackNode: BinaryNode
): RelayData & { participantJids: string[]; uuid: string } {
    const relays: RelayEndpoint[] = []
    const participantJids: string[] = []
    const participantSeen = new Set<string>()
    let uuid = ''
    let selfPid: number | undefined
    let peerPid: number | undefined

    if (!ackNode.content || !Array.isArray(ackNode.content)) {
        return { endpoints: relays, participantJids, uuid }
    }

    for (const child of ackNode.content) {
        if (typeof child !== 'object' || !('tag' in child)) continue

        if (child.tag === 'user' && Array.isArray(child.content)) {
            for (const deviceNode of child.content) {
                if (
                    typeof deviceNode === 'object' &&
                    'tag' in deviceNode &&
                    deviceNode.tag === 'device' &&
                    deviceNode.attrs?.jid
                ) {
                    const jid = deviceNode.attrs.jid as string
                    if (!participantSeen.has(jid)) {
                        participantSeen.add(jid)
                        participantJids.push(jid)
                    }
                }
            }
        }

        if (child.tag !== 'relay') continue

        const relayNode = child as BinaryNode
        uuid = relayNode.attrs?.uuid || ''
        if (relayNode.attrs?.self_pid) selfPid = parseInt(relayNode.attrs.self_pid, 10)
        if (relayNode.attrs?.peer_pid) peerPid = parseInt(relayNode.attrs.peer_pid, 10)

        const descriptor = {
            domainName: relayNode.attrs?.domain_name,
            enableEdgerayDtlsActiveMode: parseFlagAttr(
                relayNode.attrs?.enable_edgeray_dtls_active_mode
            )
        }

        const relayContent = getNodeChildren(relayNode)
        for (const rc of getNodeChildrenByTag(relayNode, 'participant')) {
            const jid = rc.attrs?.jid
            if (jid && !participantSeen.has(jid)) {
                participantSeen.add(jid)
                participantJids.push(jid)
            }
        }

        let relayKey = ''
        /* As duas tabelas indexadas do relay: <token> carrega a credencial de allocate e
           <auth_token> o ufrag do ICE; são conjuntos independentes, cada um com seus ids. */
        const tabelaTokens = lerTabelaIndexada(relayContent, 'token')
        const tabelaAuthTokens = lerTabelaIndexada(relayContent, 'auth_token')
        for (const rcNode of relayContent) {
            if (rcNode.tag === 'key' && rcNode.content) {
                relayKey = getNodeTextContent(rcNode) ?? ''
            }
        }

        for (const endpointTag of RELAY_ENDPOINT_TAGS) {
            for (const rcNode of getNodeChildrenByTag(relayNode, endpointTag)) {
                const addrBytes = rcNode.content
                if (!(addrBytes instanceof Uint8Array)) continue

                const addrLength = addrBytes.length
                if (
                    addrLength !== IPV4_ENDPOINT_BYTES &&
                    addrLength !== IPV6_ENDPOINT_BYTES &&
                    addrLength !== DUAL_STACK_ENDPOINT_BYTES
                ) {
                    continue
                }

                const tokenId = rcNode.attrs?.token_id || '0'
                /* O auth_token_id ausente vale 0: o endpoint referencia o índice zero da
                   tabela de <auth_token>, e não "nenhuma credencial" (default do WA Web). */
                const authTokenId = rcNode.attrs?.auth_token_id || '0'
                const indiceToken = parseInt(tokenId, 10)
                const indiceAuthToken = parseInt(authTokenId, 10)
                const tokenTexto = Number.isSafeInteger(indiceToken)
                    ? tabelaTokens.textos[indiceToken]
                    : undefined
                const authTokenTexto = Number.isSafeInteger(indiceAuthToken)
                    ? tabelaAuthTokens.textos[indiceAuthToken]
                    : undefined
                /* Slot ausente ou conteúdo vazio é credencial ausente: nada é inventado. */
                const authToken = authTokenTexto ? authTokenTexto : undefined

                const shared = {
                    tokenId,
                    token: tokenTexto !== undefined ? tokenTexto : '',
                    authToken,
                    rawAuthToken:
                        authToken !== undefined
                            ? tabelaAuthTokens.brutos[indiceAuthToken]
                            : undefined,
                    rawToken:
                        tokenTexto !== undefined ? tabelaTokens.brutos[indiceToken] : undefined,
                    key: relayKey,
                    relayId: parseInt(rcNode.attrs?.relay_id || '0', 10),
                    protocol: rcNode.attrs?.protocol ? parseInt(rcNode.attrs.protocol, 10) : 0,
                    c2rRtt: rcNode.attrs?.c2r_rtt ? parseInt(rcNode.attrs.c2r_rtt, 10) : undefined,
                    relayName: rcNode.attrs?.relay_name || '',
                    authTokenId,
                    isFna: rcNode.attrs?.is_fna === '1',
                    /* Diagnóstico sem valores: quantas credenciais de cada tabela vieram. */
                    tokenCount: tabelaTokens.recebidos,
                    authTokenCount: tabelaAuthTokens.recebidos,
                    ...descriptor
                }

                if (addrLength !== IPV6_ENDPOINT_BYTES) {
                    const v4 = addrBytes.subarray(0, IPV4_ENDPOINT_BYTES)
                    relays.push({
                        ...shared,
                        ip: `${v4[0]}.${v4[1]}.${v4[2]}.${v4[3]}`,
                        port: (v4[4] << 8) | v4[5],
                        addressBytes: new Uint8Array(v4)
                    })
                }

                if (addrLength !== IPV4_ENDPOINT_BYTES) {
                    const v6 =
                        addrLength === IPV6_ENDPOINT_BYTES
                            ? addrBytes
                            : addrBytes.subarray(IPV4_ENDPOINT_BYTES)
                    relays.push({
                        ...shared,
                        ip: formatIpv6(v6),
                        port: (v6[16] << 8) | v6[17],
                        addressBytes: new Uint8Array(v6)
                    })
                }
            }
        }
    }

    relays.sort((a, b) => (a.c2rRtt ?? Infinity) - (b.c2rRtt ?? Infinity))
    return { endpoints: relays, participantJids, uuid, selfPid, peerPid }
}
