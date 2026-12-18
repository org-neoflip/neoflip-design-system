import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heatmap, LineChart, AreaChart, Sparkline, type HeatmapCell } from '@org-neoflip/charts'

const meta = {
  tags: ['autodocs'],
  parameters: {
    // a11y-todo: idem graficos.stories — contraste seq-* e aria-hidden-focus no plot. Pendência de decisão, listada no PR.
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `RadarChart, Treemap, MatrixChart e ComboChart.

**Use:** um insight por gráfico — o título diz o que os dados mostram.

**Não use:** gráfico decorativo sem leitura; projeção com preenchimento sólido — projeção é contorno tracejado (\`projected\`, regra 36).`,
      },
    },
  }, title: 'Gráficos/Novos' } satisfies Meta
export default meta
type S = StoryObj

const serie = Array.from({ length: 12 }, (_, i) => ({ mes: `M${i + 1}`, realizado: 300 + i * 12 + (i % 3) * 20, orcamento: 340 }))

export const LinhaComMeta: S = {
  render: () => (
    <LineChart
      label="Realizado versus orçamento por mês"
      data={serie}
      xKey="mes"
      series={[{ key: 'realizado', label: 'Realizado' }, { key: 'orcamento', label: 'Orçamento' }]}
      annotations={[{ type: 'line', y: 400, label: 'Teto', color: 'var(--nf-err)' }, { type: 'area', x1: 'M9', x2: 'M11', label: 'Projeção' }]}
    />
  ),
}

export const AreaGradiente: S = {
  render: () => (
    <AreaChart label="Consumo acumulado" data={serie} xKey="mes" series={[{ key: 'realizado', label: 'Consumo' }]} />
  ),
}

const cells: HeatmapCell[] = []
for (const r of ['FlipOps', 'FlipGuard', 'FlipMine', 'Hub'])
  for (const c of ['Auth', 'Banco', 'Deps', 'Auditoria'])
    cells.push({ row: r, col: c, value: Math.round(Math.random() * 25) })

export const MapaDeCalor: S = {
  render: () => <Heatmap label="Verificações ok por produto e pilar" cells={cells} />,
}

export const Minigrafico: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s6)', alignItems: 'center' }}>
      <Sparkline data={[4, 6, 5, 8, 7, 10, 12, 11]} label="Economia" />
      <Sparkline data={[10, 8, 9, 6, 7, 5, 4, 3]} label="Ociosidade" color="var(--nf-err)" filled={false} />
    </div>
  ),
}
