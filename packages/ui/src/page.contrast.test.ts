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

describe.each(['light', 'dark'] as const)('contraste de página, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value

  it('título, subtítulo, rótulo do KPI, apoio e vazio sobre a superfície/fundo >= 4,5:1', () => {
    for (const bg of ['bg', 'surface']) {
      expect(ratio(v('text'), v(bg))).toBeGreaterThanOrEqual(4.5)
      expect(ratio(v('text2'), v(bg))).toBeGreaterThanOrEqual(4.5)
    }
  })
  it.each(['primary', 'ok', 'warn', 'err', 'info', 'text2'])('barra do KPI (%s) sobre a superfície >= 3:1', (tone) => {
    expect(ratio(v(tone), v('surface'))).toBeGreaterThanOrEqual(3)
  })
  it('botão de ajuda: text2 sobre bg e sobre surface2 (hover) >= 4,5:1; ícone do vazio text2 sobre surface2 >= 4,5:1', () => {
    expect(ratio(v('text2'), v('bg'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text2'), v('surface2'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('primary-text'), v('surface2'))).toBeGreaterThanOrEqual(4.5)
  })
  it('skeleton (surface2) sobre a superfície: fundo decorativo, sem exigência de contraste (só registro de visibilidade >= 1,05:1)', () => {
    expect(ratio(v('surface2'), v('surface'))).toBeGreaterThanOrEqual(1.05)
  })
})
