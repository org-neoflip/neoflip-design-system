import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = dirname(fileURLToPath(import.meta.url))

describe('styles.css', () => {
  it('importa todo .css de componente (senão o componente sai sem estilo nos produtos)', () => {
    const bundle = readFileSync(join(dir, 'styles.css'), 'utf8')
    const missing = readdirSync(dir).filter((f) => f.endsWith('.css') && f !== 'styles.css' && !bundle.includes(`'./${f}'`))
    expect(missing).toEqual([])
  })
})
