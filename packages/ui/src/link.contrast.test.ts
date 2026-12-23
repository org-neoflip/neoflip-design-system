import tokens from '../../tokens/tokens.json'

// Contraste dos tokens de link (WCAG 2.2 AA) — falha o CI se algum par cair abaixo de 4,5:1.
// Superfícies cobertas: base (bg/surface/surface2), banners (info/ok/warn/err) e a sidebar escura.
// A sidebar usa tokens próprios: --nf-link NÃO é para contexto escuro no tema claro (mede 3,00:1);
// navegação na sidebar usa sidebar-text/sidebar-active-text, verificados aqui no lugar dele.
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

describe.each(['light', 'dark'] as const)('contraste dos tokens de link, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value

  it.each(['bg', 'surface', 'surface2', 'info-bg', 'ok-bg', 'warn-bg', 'err-bg'])(
    'link sobre %s >= 4,5:1',
    (bg) => {
      expect(ratio(v('link'), v(bg))).toBeGreaterThanOrEqual(4.5)
    },
  )
  it.each(['bg', 'surface', 'surface2'])('link-hover sobre %s >= 4,5:1', (bg) => {
    expect(ratio(v('link-hover'), v(bg))).toBeGreaterThanOrEqual(4.5)
  })
  it.each(['bg', 'surface', 'surface2'])('link-active sobre %s >= 4,5:1', (bg) => {
    expect(ratio(v('link-active'), v(bg))).toBeGreaterThanOrEqual(4.5)
  })
  it('anel de foco >= 3:1 sobre bg e surface', () => {
    expect(ratio(v('focus'), v('bg'))).toBeGreaterThanOrEqual(3)
    expect(ratio(v('focus'), v('surface'))).toBeGreaterThanOrEqual(3)
  })
  it('sidebar escura: sidebar-text e sidebar-active-text >= 4,5:1', () => {
    expect(ratio(v('sidebar-text'), v('sidebar-bg'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('sidebar-active-text'), v('sidebar-bg'))).toBeGreaterThanOrEqual(4.5)
  })
})
