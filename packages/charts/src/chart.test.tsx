import { render, screen, within } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { AreaChart, BarChart, LineChart } from './index.js'

const data = [
  { mes: 'Jan', receita: 10, custo: 4 },
  { mes: 'Fev', receita: 12, custo: 5 },
]
const series = [{ key: 'receita', label: 'Receita' }, { key: 'custo', label: 'Custo' }]
const brl = (v: number) => `R$ ${v}`

describe.each([
  ['BarChart', BarChart],
  ['AreaChart', AreaChart],
  ['LineChart', LineChart],
])('%s', (_n, Chart) => {
  it('expõe os dados como tabela com legenda e formatação', () => {
    render(<Chart label="Receita e custo por mês" data={data} xKey="mes" xLabel="Mês" series={series} formatValue={brl} />)
    const table = screen.getByRole('table', { name: 'Receita e custo por mês' })
    expect(within(table).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Mês', 'Receita', 'Custo'])
    expect(within(table).getByRole('row', { name: /Jan/ })).toHaveTextContent('R$ 10')
  })
  it('esconde o desenho do leitor de tela (a tabela é a versão acessível)', () => {
    const { container } = render(<Chart label="x" data={data} xKey="mes" series={series} />)
    expect(container.querySelector('.nf-chart__plot')).toHaveAttribute('aria-hidden', 'true')
  })
  it('mostra legenda só com mais de uma série, salvo pedido', () => {
    const { container, rerender } = render(<Chart label="x" data={data} xKey="mes" series={series} />)
    expect(container.querySelector('.nf-chart__legend')).toBeInTheDocument()
    rerender(<Chart label="x" data={data} xKey="mes" series={[series[0]]} />)
    expect(container.querySelector('.nf-chart__legend')).toBeNull()
    rerender(<Chart label="x" data={data} xKey="mes" series={[series[0]]} legend />)
    expect(container.querySelector('.nf-chart__legend')).toBeInTheDocument()
  })
  it('sem dados explica o que falta', () => {
    render(<Chart label="x" data={[]} xKey="mes" series={series} emptyText="Nenhum lançamento ainda." />)
    expect(screen.getByText('Nenhum lançamento ainda.')).toBeInTheDocument()
    expect(screen.queryByRole('table')).toBeNull()
  })
  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<Chart label="Receita e custo" data={data} xKey="mes" series={series} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('BarChart', () => {
  it('aceita barras horizontais, valores na ponta e cor por linha', () => {
    render(<BarChart label="Ativos por risco" data={[{ n: 'Alto', v: 3 }, { n: 'Baixo', v: 9 }]} xKey="n" series={[{ key: 'v', label: 'Ativos' }]} orientation="rows" showValues colorBy={(r) => (r.n === 'Alto' ? 'var(--nf-err)' : undefined)} />)
    expect(screen.getByRole('table', { name: 'Ativos por risco' })).toBeInTheDocument()
  })
})
