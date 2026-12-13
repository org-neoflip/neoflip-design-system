// Gera dist/tokens.css (--nf-*) a partir de tokens.json: tema claro, escuro e automático.
// Nomes seguem o build.py do repositório de standards (ex.: --nf-primary-hover, --nf-r-md, --nf-s4).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const t = JSON.parse(readFileSync(resolve(here, 'tokens.json'), 'utf8'))
const val = (v) => (v && typeof v === 'object' && '$value' in v ? v.$value : v)
const dash = (k) => k.replace(/_/g, '-')

// Vidro: a borda e o scrim seguem o build.py do standards (mesmos valores).
const extra = (mode) =>
  mode === 'light'
    ? '  --nf-glass-border: rgba(255,255,255,.55);\n  --nf-scrim: rgba(1,4,23,.6);'
    : '  --nf-glass-border: rgba(120,150,255,.55);\n  --nf-scrim: rgba(1,4,23,.6);'

const colors = (mode) =>
  Object.entries(t.color[mode])
    .map(([k, v]) => `  --nf-${dash(k)}: ${val(v)};`)
    .concat(extra(mode))
    .join('\n')

const common = []
for (const [k, v] of Object.entries(t.radius)) common.push(`  --nf-r-${k}: ${val(v)};`)
for (const [k, v] of Object.entries(t.space)) common.push(`  --nf-s${k}: ${val(v)};`)
common.push(`  --nf-font: ${val(t.font.sans)};`, `  --nf-font-display: ${val(t.font.display)};`, `  --nf-mono: ${val(t.font.mono)};`)
for (const [k, v] of Object.entries(t.font.size)) common.push(`  --nf-fs-${k}: ${val(v)};`)
for (const [k, v] of Object.entries(t.motion)) common.push(`  --nf-${k === 'ease' ? 'ease' : 't-' + k}: ${val(v)};`)
for (const [k, v] of Object.entries(t.size)) common.push(`  --nf-size-${k}: ${val(v)};`)

const css = `/* Gerado por packages/tokens/build.mjs a partir de tokens.json. Não editar à mão. */
:root {
${common.join('\n')}
${colors('light')}
  color-scheme: light;
}
:root[data-theme='dark'] {
${colors('dark')}
  color-scheme: dark;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']):not([data-theme='dark']) {
${colors('dark').replace(/^ {2}/gm, '    ')}
    color-scheme: dark;
  }
}
/* Sem transparência: o vidro vira superfície sólida. */
@media (prefers-reduced-transparency: reduce) {
  :root:root:root { --nf-glass-bg: var(--nf-surface); }
}
`
for (const need of ['shadow-sm', 'shadow-md', 'shadow-lg', 'glass-bg', 'glass-border', 'scrim']) {
  if (!css.includes(`--nf-${need}:`)) throw new Error(`token ausente no CSS: --nf-${need}`)
}
mkdirSync(resolve(here, 'dist'), { recursive: true })
writeFileSync(resolve(here, 'dist/tokens.css'), css)
console.log('dist/tokens.css gerado')
