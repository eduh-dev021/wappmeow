import assert from 'node:assert/strict'
import test from 'node:test'

import { applyLimitedTimeOfferToButtonParams } from '@message/kinds/interactive'

test('applyLimitedTimeOfferToButtonParams builds the offer payload from scratch', () => {
    const json = JSON.parse(applyLimitedTimeOfferToButtonParams(undefined, { text: 'FRETE GRÁTIS' }))
    assert.deepEqual(json, { limited_time_offer: { text: 'FRETE GRÁTIS', url: '' } })
})

test('applyLimitedTimeOfferToButtonParams merges into existing button params', () => {
    const base = JSON.stringify({ display_text: 'Copiar código', id: 'cta1' })
    const json = JSON.parse(
        applyLimitedTimeOfferToButtonParams(base, {
            text: '-20% hoje',
            url: 'https://loja.example/oferta',
            copyCode: 'MIAU20',
            expirationTimeMs: 1_800_000_600_000
        })
    )
    assert.equal(json.display_text, 'Copiar código')
    assert.equal(json.id, 'cta1')
    assert.deepEqual(json.limited_time_offer, {
        text: '-20% hoje',
        url: 'https://loja.example/oferta',
        copy_code: 'MIAU20',
        expiration_time: 1_800_000_600_000
    })
})

test('applyLimitedTimeOfferToButtonParams ignores non-object base JSON', () => {
    const json = JSON.parse(applyLimitedTimeOfferToButtonParams('[1,2]', { text: 'x' }))
    assert.deepEqual(json, { limited_time_offer: { text: 'x', url: '' } })
    const json2 = JSON.parse(applyLimitedTimeOfferToButtonParams('não-json', { text: 'x' }))
    assert.deepEqual(json2, { limited_time_offer: { text: 'x', url: '' } })
})
