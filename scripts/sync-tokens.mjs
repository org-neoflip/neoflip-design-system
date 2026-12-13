// Copia tokens.json do repositório de standards para packages/tokens/tokens.json.
// Uso: NEOFLIP_STANDARDS_DIR=~/dev/neoflip-engineering-standards npm run tokens:sync
// (ou passe o caminho do repositório de standards como argumento).
import { copyFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve } from 'node:path'

const raw = process.argv[2] || process.env.NEOFLIP_STANDARDS_DIR
if (!raw) {
  console.error('Informe o repositório de standards: argumento ou NEOFLIP_STANDARDS_DIR.')
  process.exit(1)
}
const base = resolve(raw.replace(/^~(?=$|\/)/, homedir()))
const src = resolve(base, 'normas/design-system/tokens.json')
if (!existsSync(src)) {
  console.error(`Não encontrei ${src}`)
  process.exit(1)
}
copyFileSync(src, resolve('packages/tokens/tokens.json'))
console.log('tokens.json sincronizado de', src)
