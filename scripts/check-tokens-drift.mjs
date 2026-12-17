// Verifica drift entre a fonte única (neoflip-engineering-standards/normas/design-system/tokens.json)
// e a cópia deste repositório (packages/tokens/tokens.json). Falha se divergirem.
// Uso: node scripts/check-tokens-drift.mjs <caminho-do-tokens.json-do-standards>
// No CI, o standards é obtido por checkout (ver .github/workflows/tokens-drift.yml).
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const ref = process.argv[2] || process.env.STANDARDS_TOKENS
if (!ref || !existsSync(ref)) {
  console.error('Informe o caminho do tokens.json do standards (argumento ou STANDARDS_TOKENS).')
  process.exit(2)
}
const flat = (obj, prefix = '') => {
  const out = {}
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object') {
      if ('$value' in v) out[prefix + k] = String(v.$value)
      else Object.assign(out, flat(v, prefix + k + '.'))
    }
  }
  return out
}
const a = flat(JSON.parse(readFileSync(resolve('packages/tokens/tokens.json'), 'utf8')))
const b = flat(JSON.parse(readFileSync(resolve(ref), 'utf8')))
const onlyA = Object.keys(a).filter((k) => !(k in b))
const onlyB = Object.keys(b).filter((k) => !(k in a))
const diff = Object.keys(a).filter((k) => k in b && a[k] !== b[k])
if (!onlyA.length && !onlyB.length && !diff.length) {
  console.log(`tokens.json sem drift (${Object.keys(a).length} folhas idênticas).`)
  process.exit(0)
}
if (onlyA.length) console.error('Só no design system:\n' + onlyA.map((k) => '  ' + k).join('\n'))
if (onlyB.length) console.error('Só no standards:\n' + onlyB.map((k) => '  ' + k).join('\n'))
if (diff.length) console.error('Valores divergentes:\n' + diff.map((k) => `  ${k}: DS=${a[k]} standards=${b[k]}`).join('\n'))
console.error('\nDrift de tokens.json — a fonte única é o standards (normas/fonte-unica-tokens.md). Rode tokens:sync.')
process.exit(1)
