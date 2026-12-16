import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { neoflip, productAssets, productGradients, products } from '../index.js'

test('todo arquivo listado existe', () => {
  const all = [...Object.values(neoflip), ...Object.values(productAssets).flatMap((a) => Object.values(a))]
  assert.ok(all.length >= 18)
  for (const url of all) assert.ok(existsSync(fileURLToPath(url)), url)
})
test('cada produto tem lockup svg, lockup png e mark', () => {
  for (const p of products) assert.deepEqual(Object.keys(productAssets[p]), ['lockupSvg', 'lockupPng', 'markPng'])
})

test('cada produto tem gradiente de assinatura válido', () => {
  for (const p of products) {
    const g = productGradients[p]
    assert.ok(g?.startsWith('linear-gradient('), p)
  }
})
