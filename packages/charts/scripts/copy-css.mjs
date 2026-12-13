import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
mkdirSync('dist', { recursive: true })
for (const f of readdirSync('src')) if (f.endsWith('.css')) copyFileSync(`src/${f}`, `dist/${f}`)
