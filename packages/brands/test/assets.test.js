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
  const intelligenceKeys = [
    'lockupSvg', 'lockupPng', 'markPng',
    'lockupOnDarkSvg', 'lockupOnDarkPng', 'markSvg', 'markOnDarkSvg', 'markOnDarkPng',
    'faviconSvg', 'faviconIco', 'icon180Png', 'icon192Png', 'icon512Png', 'paletteJson', 'paletteCss',
  ]
  for (const p of products) {
    const expected = p === 'neoflip-intelligence' ? intelligenceKeys : ['lockupSvg', 'lockupPng', 'markPng']
    assert.deepEqual(Object.keys(productAssets[p]), expected)
  }
})

test('kit estendido do NeoFlip Intelligence está completo', () => {
  const files = [
    'lockup-mono-white.svg', 'lockup-mono-black.svg', 'lockup-vertical.svg', 'lockup-vertical-on-dark.svg',
    'editorial.svg', 'editorial-on-dark.svg', 'mark-mono-white.svg', 'mark-mono-black.svg',
    'icon-16.png', 'icon-32.png', 'icon-48.png', 'icon-64.png',
    'PlusJakartaSans.ttf', 'PlusJakartaSans-OFL.txt',
    'animated/neoflip-intelligence-horizontal-cor.svg', 'animated/neoflip-intelligence-horizontal-cor.gif',
    'animated/neoflip-intelligence-simbolo-cor.svg', 'animated/neoflip-intelligence-simbolo-cor.gif',
  ]
  for (const file of files) {
    const url = new URL(`../assets/products/neoflip-intelligence/${file}`, import.meta.url)
    assert.ok(existsSync(fileURLToPath(url)), file)
  }
})

test('cada produto tem gradiente de assinatura válido', () => {
  for (const p of products) {
    const g = productGradients[p]
    assert.ok(g?.startsWith('linear-gradient('), p)
  }
})
