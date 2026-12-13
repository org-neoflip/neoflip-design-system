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

describe.each(['light', 'dark'] as const)('contraste dos campos, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value

  it.each(['text', 'text2', 'err'])('texto %s sobre a superfície >= 4,5:1', (fg) => {
    expect(ratio(v(fg), v('surface'))).toBeGreaterThanOrEqual(4.5)
  })
  it('placeholder (muted) sobre a superfície >= 4,5:1', () => {
    expect(ratio(v('muted'), v('surface'))).toBeGreaterThanOrEqual(4.5)
  })
  it.each(['border', 'text2'])('borda do controle (%s) sobre a superfície >= 3:1 (WCAG 1.4.11)', (b) => {
    expect(ratio(v(b), v('surface'))).toBeGreaterThanOrEqual(3)
  })
  it('marca do checkbox e do switch: on-primary sobre primary >= 3:1', () => {
    expect(ratio(v('on-primary'), v('primary'))).toBeGreaterThanOrEqual(3)
  })
  it('polegar do switch desligado (text2) sobre a trilha (surface2) >= 3:1', () => {
    expect(ratio(v('text2'), v('surface2'))).toBeGreaterThanOrEqual(3)
  })
})
