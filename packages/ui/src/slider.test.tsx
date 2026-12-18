import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Slider } from './slider'
import { Card } from './card'
import { Kpi } from './kpi'
import { PageHeader } from './page-header'
import { QuotaMeter } from './ring'
import { Button } from './button'
import { Pencil } from 'lucide-react'

describe('Slider', () => {
  it('tem nome acessível, valor em texto e estado em texto', async () => {
    const { container } = render(<Slider label="Crescimento do consumo" value={20} onValueChange={() => {}} formatValue={(v) => `+${v}%`} status="dentro da cota" statusTone="ok" />)
    expect(screen.getByRole('slider', { name: 'Crescimento do consumo' })).toHaveValue('20')
    expect(screen.getByText('+20%')).toBeInTheDocument()
    expect(screen.getByText('dentro da cota')).toHaveAttribute('data-tone', 'ok')
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('composição do wireframe', () => {
  it('Card com faixa marca o tom e esconde a faixa dos leitores de tela', () => {
    const { container } = render(<Card title="FlipOps" band="action">x</Card>)
    expect(container.querySelector('section')).toHaveAttribute('data-band', 'action')
    expect(container.querySelector('.nf-card__band')).toHaveAttribute('aria-hidden', 'true')
  })
  it('Kpi e neutro: superficie unica, sem tons (regra 41)', () => {
    const { container } = render(<Kpi label="Ciclo" value="Anual" />)
    expect(container.querySelector('.nf-kpi')).not.toHaveAttribute('data-tone')
  })
  it('PageHeader mostra o eyebrow acima do título', () => {
    render(<PageHeader title="Licenciamento" eyebrow="NeoFlip ONE › Licenciamento" />)
    expect(screen.getByText('NeoFlip ONE › Licenciamento')).toBeInTheDocument()
  })
  it('QuotaMeter em painel diz o estado em texto', () => {
    const { rerender } = render(<QuotaMeter variant="panel" label="Contas" used={8} total={10} />)
    expect(screen.getByText('Atenção: acima de 80%')).toBeInTheDocument()
    rerender(<QuotaMeter variant="panel" label="Contas" used={10} total={10} />)
    expect(screen.getByText('Cota esgotada')).toBeInTheDocument()
    rerender(<QuotaMeter variant="panel" label="Contas" used={4} total={10} />)
    expect(screen.queryByText(/Atenção|esgotada/)).toBeNull()
  })
  it('Button só com ícone vira botão compacto e o tom danger fica marcado', () => {
    render(<><Button variant="ghost" icon={<Pencil aria-hidden />} aria-label="Editar" /><Button variant="ghost" tone="danger" icon={<Pencil aria-hidden />} aria-label="Excluir" /><Button icon={<Pencil aria-hidden />}>Com texto</Button></>)
    expect(screen.getByRole('button', { name: 'Editar' })).toHaveAttribute('data-icon-only', 'true')
    expect(screen.getByRole('button', { name: 'Excluir' })).toHaveAttribute('data-tone', 'danger')
    expect(screen.getByRole('button', { name: 'Com texto' })).not.toHaveAttribute('data-icon-only')
  })
})
