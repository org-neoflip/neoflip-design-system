import type { Meta, StoryObj } from '@storybook/react-vite'
import { AreaChart, BarChart, ComboChart, DonutChart, LineChart } from '../../../packages/charts/src/index'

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
const PREVISAO = [
  { mes: 'set', real: 138000, orcamento: 140000, previsao: null, faixa: null },
  { mes: 'out', real: 176000, orcamento: 150000, previsao: null, faixa: null },
  { mes: 'nov', real: 190000, orcamento: 175000, previsao: 190000, faixa: null },
  { mes: 'dez', real: null, orcamento: 185000, previsao: 201000, faixa: [188000, 214000] },
  { mes: 'jan', real: null, orcamento: 190000, previsao: 208000, faixa: [190000, 228000] },
]
export const CombinadoComPrevisao: S = {
  render: () => <ComboChart label="Realizado, orçamento e previsão" data={PREVISAO} xKey="mes" xLabel="Mês" formatValue={brl} yDomain="auto"
    series={[
      { key: 'faixa', label: 'Faixa da previsão', type: 'range', color: 'var(--nf-warn)' },
      { key: 'real', label: 'Realizado', type: 'area', dots: true },
      { key: 'orcamento', label: 'Orçamento', type: 'line', dashed: true, color: 'var(--nf-chart-6)' },
      { key: 'previsao', label: 'Previsão', type: 'line', dashed: true, dots: true, color: 'var(--nf-warn)' },
    ]} />,
}
export const CombinadoBarrasELinha: S = {
  render: () => <ComboChart label="Receita x meta" data={MESES.map((m) => ({ ...m, meta: 160000 }))} xKey="mes" xLabel="Mês" formatValue={brl}
    series={[
      { key: 'receita', label: 'Receita', colorBy: (r) => (Number(r.receita) < 160000 ? 'var(--nf-err)' : undefined) },
      { key: 'meta', label: 'Meta', type: 'line', dashed: true, color: 'var(--nf-chart-6)' },
    ]} />,
}
export const SemDados: S = {
  render: () => <BarChart label="Receita por mês" data={[]} xKey="mes" series={SERIES} emptyText="Nenhum lançamento ainda. Cadastre ou importe um CSV." />,
}
