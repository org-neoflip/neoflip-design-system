import { render, screen, within } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { AreaChart, BarChart, ComboChart, DonutChart, LineChart, MatrixChart, RadarChart, Treemap } from './index.js'
import { niceMax } from './shapes.js'
import { barCellProps } from './chart.js'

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
  ['ComboChart', ComboChart],
  ['RadarChart', RadarChart],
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

describe('DonutChart', () => {
  const risco = [{ nivel: 'Alto', ativos: 3 }, { nivel: 'Médio', ativos: 5 }, { nivel: 'Baixo', ativos: 2 }, { nivel: 'Nulo', ativos: 0 }]
  const props = { label: 'Ativos por nível de risco', data: risco, nameKey: 'nivel', valueKey: 'ativos', nameLabel: 'Risco', valueLabel: 'Ativos' } as const
  it('expõe os dados como tabela', () => {
    render(<DonutChart {...props} />)
    const table = screen.getByRole('table', { name: 'Ativos por nível de risco' })
    expect(within(table).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Risco', 'Ativos'])
    expect(within(table).getByRole('row', { name: /Médio/ })).toHaveTextContent('5')
  })
  it('legenda com nome, valor e porcentagem; ignora fatias zeradas', () => {
    const { container } = render(<DonutChart {...props} />)
    const legend = container.querySelector('.nf-chart__legend')!
    expect(legend).toHaveAttribute('aria-hidden', 'true')
    expect(legend).toHaveTextContent('Alto3 · 30%')
    expect(legend).toHaveTextContent('Médio5 · 50%')
    expect(legend).not.toHaveTextContent('Nulo')
  })
  it('mostra o total no centro quando pedido', () => {
    const { container } = render(<DonutChart {...props} centerLabel="ativos" />)
    expect(container.querySelector('.nf-chart__center')).toHaveTextContent('10ativos')
  })
  it('esconde o desenho do leitor de tela', () => {
    const { container } = render(<DonutChart {...props} />)
    expect(container.querySelector('.nf-chart__plot')).toHaveAttribute('aria-hidden', 'true')
  })
  it('sem dados ou soma zero explica o que falta', () => {
    render(<DonutChart {...props} data={[{ nivel: 'Alto', ativos: 0 }]} emptyText="Nenhum ativo ainda." />)
    expect(screen.getByText('Nenhum ativo ainda.')).toBeInTheDocument()
    expect(screen.queryByRole('table')).toBeNull()
  })
  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<DonutChart {...props} centerLabel="ativos" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('ComboChart com faixa e valores ausentes', () => {
  const dados = [{ mes: 'Jan', real: 10, faixa: null }, { mes: 'Fev', real: null, faixa: [8, 12] }]
  it('mostra travessão para ausente e "a – b" para a faixa na tabela', () => {
    render(<ComboChart label="Previsão" data={dados} xKey="mes" formatValue={brl}
      series={[{ key: 'real', label: 'Realizado', type: 'area' }, { key: 'faixa', label: 'Faixa', type: 'range' }]} />)
    const table = screen.getByRole('table', { name: 'Previsão' })
    expect(within(table).getByRole('row', { name: /Jan/ })).toHaveTextContent('R$ 10—')
    expect(within(table).getByRole('row', { name: /Fev/ })).toHaveTextContent('—R$ 8 – R$ 12')
  })
})

describe('Treemap', () => {
  const dados = [{ nome: 'JSL', custo: 30 }, { nome: 'Movida', custo: 70 }]
  it('tem tabela com nomes e valores, e texto de vazio quando tudo é zero', () => {
    const { rerender } = render(<Treemap label="Mapa de custos" data={dados} nameKey="nome" valueKey="custo" formatValue={brl} />)
    expect(within(screen.getByRole('table', { name: 'Mapa de custos' })).getByRole('row', { name: /Movida/ })).toHaveTextContent('R$ 70')
    rerender(<Treemap label="Mapa de custos" data={[{ nome: 'JSL', custo: 0 }]} nameKey="nome" valueKey="custo" />)
    expect(screen.getByText('Sem dados no período.')).toBeInTheDocument()
  })
  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<Treemap label="Mapa de custos" data={dados} nameKey="nome" valueKey="custo" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MatrixChart', () => {
  it('arredonda o topo do eixo', () => {
    expect([niceMax(180000), niceMax(90), niceMax(0)]).toEqual([200000, 100, 1])
  })
  const dados = [{ nome: 'Rightsizing', esforco: 1, economia: 90, risco: 'baixo' }, { nome: 'Migração', esforco: 3, economia: 10, risco: 'alto' }]
  const q = { topLeft: { label: 'Quick wins' }, topRight: { label: 'Estratégicos' }, bottomLeft: { label: 'Lacunas' }, bottomRight: { label: 'Reavaliar' } }
  const el = <MatrixChart label="Priorização" data={dados} nameKey="nome" xKey="esforco" yKey="economia" xLabel="Esforço" yLabel="Economia"
    xDomain={[0.9, 3.1]} yDomain={[0, 100]} formatY={brl} quadrants={q} details={[{ label: 'Risco', value: (r) => String(r.risco) }]} />
  it('a tabela diz o quadrante de cada item e traz os detalhes', () => {
    render(el)
    const table = screen.getByRole('table', { name: 'Priorização' })
    expect(within(table).getByRole('row', { name: /Rightsizing/ })).toHaveTextContent('1R$ 90Quick winsbaixo')
    expect(within(table).getByRole('row', { name: /Migração/ })).toHaveTextContent('3R$ 10Reavaliaralto')
  })
  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(el)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('BarChart com projeção', () => {
  it('barCellProps: linha projected vira contorno tracejado sem preenchimento', () => {
    const proj = barCellProps({ v: 140, projected: true }, 'var(--nf-chart-1)', 'var(--nf-chart-1)')
    expect(proj.fill).toBe('transparent')
    expect(proj.strokeDasharray).toBeTruthy()
    expect(proj.stroke).toBe('var(--nf-chart-1)')
    expect(proj.style).toBeUndefined()
  })
  it('barCellProps: linha normal mantém preenchimento e brilho', () => {
    const normal = barCellProps({ v: 100 }, 'var(--nf-chart-1)', 'var(--nf-chart-1)') as { fill: string; style: unknown }
    expect(normal.fill).toBe('var(--nf-chart-1)')
    expect(normal.style).toBeTruthy()
    expect('strokeDasharray' in normal).toBe(false)
  })
  it('barCellProps: projeção não se aplica a empilhado', () => {
    const st = barCellProps({ v: 140, projected: true }, 'var(--nf-chart-1)', 'var(--nf-chart-1)', true)
    expect(st.fill).toBe('var(--nf-chart-1)')
  })
  it('renderiza sem quebrar com linhas projetadas', () => {
    render(
      <BarChart
        label="Faturamento"
        data={[
          { l: 'out', v: 100 },
          { l: 'dez (proj.)', v: 140, projected: true },
        ]}
        xKey="l"
        series={[{ key: 'v', label: 'Receita' }]}
      />,
    )
    expect(screen.getByText('Faturamento')).toBeInTheDocument()
  })
})
