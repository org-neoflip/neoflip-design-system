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
type Tok = Record<string, { $value: string }>

/** Lê --nf-chart-N do bloco do tema (resolve var(--nf-x) pelos tokens). */
function palette(mode: 'light' | 'dark'): string[] {
  const c = (tokens.color as Record<string, Tok>)[mode]
  return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => c[`chart-${n}`].$value)
}

describe.each(['light', 'dark'] as const)('paleta dos gráficos, tema %s', (mode) => {
  const surface = (tokens.color as Record<string, Tok>)[mode].surface.$value
  const cores = palette(mode)
  it('dez cores', () => expect(cores).toHaveLength(10))
  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])('série %i: >= 3:1 sobre a superfície (WCAG 1.4.11)', (i) => {
    expect(ratio(cores[i], surface)).toBeGreaterThanOrEqual(3)
  })
  it('cores distintas entre si', () => expect(new Set(cores).size).toBe(10))
})
