import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import tokens from '../../tokens/tokens.json'
import { Tab, TabPanel, Tabs, TabsList } from './tabs'

const demo = (props: { onValueChange?: (v: unknown) => void } = {}) => (
  <Tabs defaultValue="resumo" {...props}>
    <TabsList aria-label="Seções do cliente">
      <Tab value="resumo">Resumo</Tab>
      <Tab value="riscos">Riscos</Tab>
      <Tab value="docs">Documentos</Tab>
    </TabsList>
    <TabPanel value="resumo">Painel resumo</TabPanel>
    <TabPanel value="riscos">Painel riscos</TabPanel>
    <TabPanel value="docs">Painel documentos</TabPanel>
  </Tabs>
)

describe('Tabs', () => {
  it('papéis ARIA, nome da lista e aba inicial selecionada', () => {
    render(demo())
    expect(screen.getByRole('tablist', { name: 'Seções do cliente' })).toBeInTheDocument()
    expect(screen.getAllByRole('tab')).toHaveLength(3)
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel resumo')
  })

  it('clique troca de aba e de painel', async () => {
    render(demo())
    await userEvent.click(screen.getByRole('tab', { name: 'Riscos' }))
    expect(screen.getByRole('tab', { name: 'Riscos' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel riscos')
  })

  it('teclado: seta direita, End e Home movem o foco e a seleção', async () => {
    render(demo())
    await userEvent.tab()
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Riscos' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Documentos' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'Resumo' })).toHaveFocus()
  })

  it('aba inativa fora da ordem de Tab (tabindex roving)', () => {
    render(demo())
    expect(screen.getByRole('tab', { name: 'Riscos' })).toHaveAttribute('tabindex', '-1')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(demo())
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

describe.each(['light', 'dark'] as const)('contraste das Tabs, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value
  it('aba comum: text2 sobre bg e sobre surface2 (hover) >= 4,5:1', () => {
    expect(ratio(v('text2'), v('bg'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('text'), v('surface2'))).toBeGreaterThanOrEqual(4.5)
  })
  it('aba selecionada: primary-text sobre bg >= 4,5:1; barra primary sobre bg >= 3:1', () => {
    expect(ratio(v('primary-text'), v('bg'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('primary'), v('bg'))).toBeGreaterThanOrEqual(3)
  })
  it('anel de foco >= 3:1 sobre bg', () => {
    expect(ratio(v('focus'), v('bg'))).toBeGreaterThanOrEqual(3)
  })
})
