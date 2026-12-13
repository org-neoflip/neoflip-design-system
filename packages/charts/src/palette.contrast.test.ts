import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tokens from '../../tokens/tokens.json'

const lum = (hex: string) => {
  const h = hex.replace('#', '')
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const css = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8')
type Tok = Record<string, { $value: string }>

/** Lê --nf-chart-N do bloco do tema (resolve var(--nf-x) pelos tokens). */
function palette(mode: 'light' | 'dark'): string[] {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const block = mode === 'light' ? /:root \{([^}]*)\}/.exec(css)![1] : /:root\[data-theme='dark'\] \{([^}]*)\}/.exec(css)![1]
  return [1, 2, 3, 4, 5, 6].map((n) => {
    const v = new RegExp(`--nf-chart-${n}:\\s*([^;]+);`).exec(block)![1].trim()
    const m = /^var\(--nf-([a-z-]+)\)$/.exec(v)
    return m ? c[m[1]].$value : v
  })
}

describe.each(['light', 'dark'] as const)('paleta dos gráficos, tema %s', (mode) => {
  const surface = (tokens.color as Record<string, Tok>)[mode].surface.$value
  const cores = palette(mode)
  it('seis cores', () => expect(cores).toHaveLength(6))
  it.each([0, 1, 2, 3, 4, 5])('série %i: >= 3:1 sobre a superfície (WCAG 1.4.11)', (i) => {
    expect(ratio(cores[i], surface)).toBeGreaterThanOrEqual(3)
  })
  it('cores distintas entre si', () => expect(new Set(cores).size).toBe(6))
})
