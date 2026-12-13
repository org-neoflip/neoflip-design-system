// Barra cor hex/rgb e px soltos em CSS/TSX de packages/ui e apps (tudo deve vir de --nf-*).
// Espessuras de 1 a 3 px (borda, anel de foco) são estruturais e não contam.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const roots = ['packages/ui/src', 'packages/charts/src', 'apps']
const ext = /\.(css|tsx?|mdx?)$/
const bad = [
  [/#[0-9a-fA-F]{3,8}\b/, 'cor hex solta'],
  [/\brgba?\(/, 'rgb/rgba solto'],
  [/(?<![\w.-])(?:[4-9]|\d{2,})(?:\.\d+)?px\b/, 'px solto'],
]
let fails = 0
const walk = (d) => {
  for (const n of readdirSync(d)) {
    if (n === 'node_modules' || n === 'dist' || n === 'storybook-static') continue
    const p = join(d, n)
    if (statSync(p).isDirectory()) walk(p)
    else if (ext.test(n)) {
      readFileSync(p, 'utf8').split('\n').forEach((l, i) => {
        if (l.includes('nf-lint-ignore')) return
        for (const [re, why] of bad) if (re.test(l)) { console.error(`${p}:${i + 1}: ${why}`); fails++ }
      })
    }
  }
}
for (const r of roots) { try { walk(r) } catch { /* pasta ainda não existe */ } }
if (fails) { console.error(`${fails} violação(ões).`); process.exit(1) }
console.log('Sem cor ou px soltos.')
