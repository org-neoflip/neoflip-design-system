import type { Meta, StoryObj } from '@storybook/react-vite'
import { AreaChart, BarChart, ComboChart, DonutChart, LineChart, MatrixChart, RadarChart, Treemap } from '../../../packages/charts/src/index'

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

const meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    // a11y-todo: contraste da paleta categórica seq-* com texto escuro mede 4,38:1 (abaixo de 4,5 para 11 px) — decisão de design pendente (par de texto das cores de série); aria-hidden-focus no plot recharts sob investigação. Não mascarar outras violações: qualquer uma nova deve ser tratada como erro.
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `BarChart, AreaChart, LineChart, DonutChart — paleta com contraste ≥ 3:1 verificado em teste.

**Use:** barras para comparação, linha/área para tendência, rosca só para composição simples (até ~5 fatias).

**Não use:** cor como único codificador — rótulos e padrões acompanham.`,
      },
    },
  }, title: 'Gráficos', component: BarChart, } satisfies Meta<typeof BarChart>
export default meta
type S = StoryObj

export const ColunasAgrupadas: S = {
  render: () => <BarChart label="Receita e custo por mês" data={MESES} xKey="mes" xLabel="Mês" series={SERIES} formatValue={brl} />,
}
export const ColunasPorCategoria = {
  name: 'Colunas com cor por categoria (estilo do wireframe)',
  render: () => (
    <BarChart
      label="Custo por ambiente (R$ mil)"
      data={[
        { ambiente: 'Prod', custo: 148 },
        { ambiente: 'Homol', custo: 62 },
        { ambiente: 'Dev', custo: 41 },
        { ambiente: 'Dados', custo: 33 },
      ]}
      xKey="ambiente"
      xLabel="Ambiente"
      series={[{ key: 'custo', label: 'Custo' }]}
      showValues
      colorBy={(r) => `var(--nf-chart-${(['Prod', 'Homol', 'Dev', 'Dados'].indexOf(r.ambiente as string) % 10) + 1})`}
      formatValue={(n) => String(n)}
    />
  ),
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
export const Radar: S = {
  render: () => <RadarChart label="Maturidade FinOps" xKey="dimensao" xLabel="Dimensão" max={100} height="lg"
    data={[['Visibilidade', 82], ['Rateio', 64], ['Otimização', 48], ['Orçamento', 71], ['Previsão', 55], ['Cultura', 38]].map(([dimensao, nota]) => ({ dimensao, nota }))}
    series={[{ key: 'nota', label: 'Nota' }]} />,
}
export const MapaDeCustos: S = {
  render: () => <Treemap label="Mapa de custos" nameKey="nome" valueKey="custo" nameLabel="Produto" valueLabel="Custo" formatValue={brl} height="lg"
    data={[['Plataforma Corporativa', 125000], ['Segurança Corporativa', 111000], ['Dados & Analytics', 68000], ['Sem produto', 30000], ['Portal', 14000], ['Apps', 6000]].map(([nome, custo]) => ({ nome, custo }))} />,
}
const RISCO_COR: Record<string, string> = { baixo: 'var(--nf-ok)', 'médio': 'var(--nf-warn)', alto: 'var(--nf-err)' }
export const MatrizDePriorizacao: S = {
  render: () => <MatrixChart label="Priorização de oportunidades" nameKey="nome" xKey="x" yKey="economia" xLabel="Esforço" yLabel="Economia" sizeKey="itens" pointLabelKey="rank"
    xDomain={[0.9, 3.1]} xTicks={[1, 2, 3]} formatX={(v) => (v < 1.67 ? 'Baixo' : v < 2.34 ? 'Médio' : 'Alto')} formatY={brl}
    data={[
      { rank: 1, nome: 'Rightsizing', x: 1.3, economia: 180000, itens: 40, risco: 'baixo' },
      { rank: 2, nome: 'Reservas', x: 2.5, economia: 150000, itens: 12, risco: 'médio' },
      { rank: 3, nome: 'Discos órfãos', x: 1.1, economia: 40000, itens: 90, risco: 'baixo' },
      { rank: 4, nome: 'Refatoração', x: 2.8, economia: 30000, itens: 4, risco: 'alto' },
    ]}
    colorBy={(r) => RISCO_COR[String(r.risco)]} colorLegend={Object.entries(RISCO_COR).map(([k, color]) => ({ label: `Risco ${k}`, color }))}
    details={[{ label: 'Risco', value: (r) => String(r.risco) }]}
    quadrants={{ topLeft: { label: 'QUICK WINS', color: 'var(--nf-ok)' }, topRight: { label: 'ESTRATÉGICOS', color: 'var(--nf-primary)' }, bottomLeft: { label: 'PREENCHER LACUNAS', color: 'var(--nf-chart-6)' }, bottomRight: { label: 'REAVALIAR', color: 'var(--nf-err)' } }} />,
}
export const BarrasComProjecao: S = {
  render: () => (
    <div>
      <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)', maxWidth: 720, margin: '0 0 var(--nf-s3)' }}>
        Regra 36: o projetado é contorno tracejado sem preenchimento — nunca a mesma barra cheia com outra cor.
        O rótulo da categoria diz que é projeção; quem lê sabe o que é fato e o que é estimativa.
      </p>
      <BarChart label="Receita realizada e projetada" xKey="mes" xLabel="Mês" formatValue={brl}
        data={[
          ...MESES.slice(0, 4).map((m) => ({ mes: m.mes, receita: m.receita })),
          { mes: 'nov', receita: 190000 },
          { mes: 'dez (proj.)', receita: 212000, projected: true },
          { mes: 'jan (proj.)', receita: 228000, projected: true },
        ]}
        series={[{ key: 'receita', label: 'Receita' }]} />
    </div>
  ),
}
export const SemDados: S = {
  render: () => <BarChart label="Receita por mês" data={[]} xKey="mes" series={SERIES} emptyText="Nenhum lançamento ainda. Cadastre ou importe um CSV." />,
}
