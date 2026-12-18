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

/** Emparelhamento tinta × degrau do heatmap (o que styles.css aplica por data-step).
 *  Se um token de degrau mudar e o par cair abaixo de AA (4,5:1 no texto de 11 px), este teste quebra —
 *  é a proteção da decisão medida em dez/2026: seq-4 foi clareado o mínimo possível nos dois temas
 *  porque nem tinta escura nem branca alcançavam 4,5:1 nos valores anteriores (zona morta). */
const TINTA_ESCURA = '#0B1220' // nf-lint-ignore: tinta de referência medida contra os degraus (não é cor de componente)
const TINTA_CLARA = '#FFFFFF' // nf-lint-ignore: idem
const PARES: Record<'light' | 'dark', Record<string, string>> = {
  light: { 'seq-1': TINTA_ESCURA, 'seq-2': TINTA_ESCURA, 'seq-3': TINTA_ESCURA, 'seq-4': TINTA_ESCURA, 'seq-5': TINTA_CLARA },
  dark: { 'seq-1': TINTA_CLARA, 'seq-2': TINTA_CLARA, 'seq-3': TINTA_CLARA, 'seq-4': TINTA_ESCURA, 'seq-5': TINTA_ESCURA },
}

describe.each(['light', 'dark'] as const)('tinta do heatmap sobre os degraus seq, tema %s', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  for (const [degrau, tinta] of Object.entries(PARES[mode])) {
    it(`${degrau} com tinta ${tinta === TINTA_ESCURA ? 'escura' : 'clara'}: >= 4.5:1 (WCAG AA)`, () => {
      expect(ratio(c[degrau].$value, tinta)).toBeGreaterThanOrEqual(4.5)
    })
  }
})

/** Pares texto × fundo das famílias estendidas (cores categoriais de provedores e tipos de ativo).
 *  Entraram na fonte única na migração D-01 do hub; o teste trava a promessa de AA medida na inclusão. */
const FAMILIAS = ['sky', 'cyan', 'orange', 'violet'] as const

describe.each(['light', 'dark'] as const)('famílias estendidas fg × bg, tema %s', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  for (const fam of FAMILIAS) {
    it(`${fam} sobre ${fam}-bg: >= 4.5:1 (WCAG AA)`, () => {
      expect(ratio(c[fam].$value, c[`${fam}-bg`].$value)).toBeGreaterThanOrEqual(4.5)
    })
  }
  it('teal como texto sobre surface: >= 4.5:1 (uso legado do hub como tealFg)', () => {
    expect(ratio(c.teal.$value, c.surface.$value)).toBeGreaterThanOrEqual(4.5)
  })
})
