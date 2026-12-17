// Guarda de changeset: se arquivos de packages/* mudaram em relação à main e nenhum
// changeset novo (.changeset/*.md) veio no PR, falha. Roda no CI em pull_request.
// Uso local: node scripts/check-changeset.mjs [ref-base]  (padrão: origin/main)
import { execSync } from 'node:child_process'
import { readdirSync } from 'node:fs'

const base = process.argv[2] || 'origin/main'
const diff = (args) => { try { return execSync(`git diff --name-only ${args}`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean) } catch { return [] } }

const changed = diff(`${base}...HEAD`)
const pkgs = changed.filter((f) => /^packages\/(ui|charts|tokens|brands)\/(src|dist|package\.json)/.test(f) || /^packages\/[^/]+\/src\//.test(f))
const changesets = changed.filter((f) => /^\.changeset\/[^/]+\.md$/.test(f) && f !== '.changeset/README.md')

if (pkgs.length === 0) { console.log('Nenhum arquivo de pacote alterado; changeset não exigido.'); process.exit(0) }
if (changesets.length > 0) { console.log(`Changeset presente (${changesets.join(', ')}).`); process.exit(0) }
console.error(`Arquivos de pacote alterados sem changeset:\n${pkgs.map((f) => '  ' + f).join('\n')}`)
console.error('Rode `npm run changeset` e inclua o arquivo gerado no PR (ver docs/VERSIONING.md).')
process.exit(1)
