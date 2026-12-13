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

describe.each(['light', 'dark'] as const)('contraste de dados, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value

  it('cabeçalho da tabela: text2 sobre surface2 >= 4,5:1', () => {
    expect(ratio(v('text2'), v('surface2'))).toBeGreaterThanOrEqual(4.5)
  })
  it('linha com hover: text sobre surface2 >= 4,5:1', () => {
    expect(ratio(v('text'), v('surface2'))).toBeGreaterThanOrEqual(4.5)
  })
  it('ícone de ordenação ativo: primary-text sobre surface2 >= 3:1', () => {
    expect(ratio(v('primary-text'), v('surface2'))).toBeGreaterThanOrEqual(3)
  })
  it('célula, estado vazio e rodapé do Card: text e text2 sobre surface >= 4,5:1', () => {
    expect(ratio(v('text'), v('surface'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text2'), v('surface'))).toBeGreaterThanOrEqual(4.5)
  })
})
