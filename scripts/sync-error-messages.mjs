// Copia catalog/error-messages.json do repositório de standards para
// packages/ui/src/error-messages.data.ts (gerado — nunca edite à mão).
// Uso: NEOFLIP_STANDARDS_DIR=~/dev/neoflip-engineering-standards npm run errors:sync
// (ou passe o caminho do repositório de standards como argumento).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve } from 'node:path'

const raw = process.argv[2] || process.env.NEOFLIP_STANDARDS_DIR
if (!raw) {
  console.error('Informe o repositório de standards: argumento ou NEOFLIP_STANDARDS_DIR.')
  process.exit(1)
}
const base = resolve(raw.replace(/^~(?=$|\/)/, homedir()))
const src = resolve(base, 'catalog/error-messages.json')
if (!existsSync(src)) {
  console.error(`Não encontrei ${src} — rode antes: python3 scripts/build_logging_catalogs.py`)
  process.exit(1)
}
const dados = JSON.parse(readFileSync(src, 'utf-8'))
const corpo = `// GERADO por scripts/sync-error-messages.mjs a partir de catalog/error-messages.json
// do repositório org-neoflip/neoflip-engineering-standards — não edite à mão.
// Fonte única do texto ao usuário: catalog/error-messages.yaml (normas/api-erros.md).
export const ERROR_MESSAGES = ${JSON.stringify(dados, null, 2)} as const
`
writeFileSync(resolve('packages/ui/src/error-messages.data.ts'), corpo)
console.log('error-messages sincronizado de', src)
