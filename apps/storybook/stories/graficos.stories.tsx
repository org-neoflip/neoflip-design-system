import type { Meta, StoryObj } from '@storybook/react-vite'
import { AreaChart, BarChart, DonutChart, LineChart } from '../../../packages/charts/src/index'

const MESES = [
  { mes: 'jul', receita: 120000, custo: 80000 },
  { mes: 'ago', receita: 150000, custo: 92000 },
  { mes: 'set', receita: 138000, custo: 101000 },
  { mes: 'out', receita: 176000, custo: 99000 },
  { mes: 'nov', receita: 190000, custo: 118000 },
  { mes: 'dez', receita: 205000, custo: 121000 },
]
const brl = (v: number) => `R$ ${v / 1000}k`
const SERIES = [{ key: 'receita', label: 'Receita' }, { key: 'custo', label: 'Custo' }]
const RISCO = [
  { nivel: 'Alto', ativos: 4 },
  { nivel: 'Médio', ativos: 11 },
  { nivel: 'Baixo', ativos: 27 },
]
const COR_RISCO: Record<string, string> = { Alto: 'var(--nf-err)', Médio: 'var(--nf-warn)', Baixo: 'var(--nf-ok)' }

const meta = { title: 'Gráficos', component: BarChart, parameters: { layout: 'padded' } } satisfies Meta<typeof BarChart>
export default meta
type S = StoryObj

export const ColunasAgrupadas: S = {
  render: () => <BarChart label="Receita e custo por mês" data={MESES} xKey="mes" xLabel="Mês" series={SERIES} formatValue={brl} />,
}
export const ColunasEmpilhadas: S = {
  render: () => <BarChart label="Receita e custo empilhados" data={MESES} xKey="mes" xLabel="Mês" series={SERIES} stacked formatValue={brl} />,
}
export const RankingHorizontal: S = {
  render: () => <BarChart label="Ativos por nível de risco" data={RISCO} xKey="nivel" xLabel="Risco" series={[{ key: 'ativos', label: 'Ativos' }]} orientation="rows" showValues colorBy={(r) => COR_RISCO[r.nivel as string]} height="sm" categoryWidth={72} />,
}
export const Area: S = {
  render: () => <AreaChart label="Receita por mês" data={MESES} xKey="mes" xLabel="Mês" series={[SERIES[0]]} formatValue={brl} />,
}
export const Linhas: S = {
  render: () => <LineChart label="Receita e custo por mês" data={MESES} xKey="mes" xLabel="Mês" series={SERIES} formatValue={brl} />,
}
export const Rosca: S = {
  render: () => <DonutChart label="Ativos por nível de risco" data={RISCO} nameKey="nivel" valueKey="ativos" nameLabel="Risco" valueLabel="Ativos" centerLabel="ativos" colorBy={(r) => COR_RISCO[r.nivel as string]} />,
}
export const SemDados: S = {
  render: () => <BarChart label="Receita por mês" data={[]} xKey="mes" series={SERIES} emptyText="Nenhum lançamento ainda. Cadastre ou importe um CSV." />,
}
