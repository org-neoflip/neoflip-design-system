import { render, screen } from '@testing-library/react'
import { Star } from 'lucide-react'
import { axe } from 'vitest-axe'
import tokens from '../../tokens/tokens.json'
import { Badge } from './badge'

describe('Badge', () => {
  it.each(['ok', 'warn', 'err', 'info', 'neutral'] as const)('status %s é texto puro por padrão', (s) => {
    render(<Badge status={s}>Texto</Badge>)
    const el = screen.getByText('Texto')
    expect(el).toHaveAttribute('data-status', s)
    expect(el.querySelector('svg')).toBeNull()
  })

  it('ícone opcional em qualquer status', () => {
    render(<Badge status="ok" icon={<Star aria-hidden="true" />}>Favorito</Badge>)
    expect(screen.getByText('Favorito').querySelector('svg')).not.toBeNull()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <div>
        <Badge status="ok">Aprovado</Badge>
        <Badge status="warn">Atenção</Badge>
        <Badge status="err">Crítico</Badge>
        <Badge status="info">Em análise</Badge>
        <Badge>Rascunho</Badge>
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

type Tok = Record<string, { $value: string }>
const lum = (hex: string) => {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe.each(['light', 'dark'] as const)('contraste do Badge, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  it.each(['ok', 'warn', 'err', 'info'])('%s: texto sobre o fundo >= 4,5:1', (s) => {
    expect(ratio(c[s].$value, c[`${s}-bg`].$value)).toBeGreaterThanOrEqual(4.5)
  })
  it('neutral: text2 sobre surface2 >= 4,5:1', () => {
    expect(ratio(c.text2.$value, c.surface2.$value)).toBeGreaterThanOrEqual(4.5)
  })
})
