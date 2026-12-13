import tokens from '../../tokens/tokens.json'

type Tok = Record<string, { $value: string }>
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

describe.each(['light', 'dark'] as const)('contraste do feedback, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value

  it.each(['ok', 'warn', 'err', 'info'])('Alert %s: texto e texto secundário sobre o fundo >= 4,5:1', (s) => {
    expect(ratio(v('text'), v(`${s}-bg`))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text2'), v(`${s}-bg`))).toBeGreaterThanOrEqual(4.5)
  })
  it.each(['ok', 'warn', 'err', 'info'])('Alert %s: ícone e borda (cor do status) sobre o fundo >= 3:1', (s) => {
    expect(ratio(v(s), v(`${s}-bg`))).toBeGreaterThanOrEqual(3)
  })
  it.each(['ok', 'warn', 'err', 'info'])('Toast %s: ícone e borda sobre a superfície >= 3:1', (s) => {
    expect(ratio(v(s), v('surface'))).toBeGreaterThanOrEqual(3)
  })
  it('Toast: texto e texto secundário sobre a superfície >= 4,5:1', () => {
    expect(ratio(v('text'), v('surface'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text2'), v('surface'))).toBeGreaterThanOrEqual(4.5)
  })
  it('Tooltip: fundo (text) com texto (bg) >= 4,5:1', () => {
    expect(ratio(v('bg'), v('text'))).toBeGreaterThanOrEqual(4.5)
  })
})
