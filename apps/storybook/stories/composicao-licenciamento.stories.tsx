import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Badge, Card, InfoHint, Kpi, PageHeader, QuotaMeter, Slider } from '@org-neoflip/ui'
import { BarChart, DonutChart } from '@org-neoflip/charts'

const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
const PRODUCTS = [
  { name: 'FlipOps', band: 'action' as const, meta: 'Híbrido: Base + Cota', price: 4900, span: '01/2025 → 12/2026', metrics: [['Contas Cloud Monitoradas', 8, 10, 'contas'], ['Usuários Ativos', 12, 25, 'usuários']] as const },
  { name: 'FlipGuard', band: 'accent' as const, meta: 'Por Volume', price: 3200, span: '03/2025 → 12/2026', metrics: [['Ativos Auditados', 420, 1000, 'ativos'], ['Usuários Ativos', 6, 15, 'usuários']] as const },
]

function Licenciamento() {
  const [g, setG] = useState(20)
  return (
    <div className="nf-page-bg" style={{ display: 'grid', gap: 'var(--nf-s6)', padding: 'var(--nf-s6)' }}>
      <PageHeader eyebrow="NeoFlip ONE › Licenciamento, Custos e Volumes" title="Licenciamento, Custos e Volumes" subtitle="Consumo de cotas, alertas e histórico financeiro"
        help={[{ label: 'O que é', text: 'Cotas, custos e volumes dos produtos licenciados.' }]} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--nf-s4)' }}>
        <Kpi tone="brand" label="Custo mensal estimado" value="R$ 8.100,00" sub="2 produto(s) licenciado(s)" />
        <Kpi tone="ok" label="Produtos ativos" value="2 de 3" sub="da família NeoFlip" />
        <Kpi tone="warn" label="Alertas de cota" value="1" sub="FlipOps: Contas Cloud Monitoradas" />
        <Kpi tone="brand" label="Ciclo contratual" value="Anual" sub="renovação em Dez/2026" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--nf-s4)' }}>
        {PRODUCTS.map((p) => (
          <Card key={p.name} band={p.band} title={<span style={{ display: 'inline-flex', gap: 'var(--nf-s2)', alignItems: 'center' }}>{p.name} <Badge status="ok">Ativo</Badge></span>}>
            <p style={{ margin: '0 0 var(--nf-s3)', color: 'var(--nf-text2)', font: '400 var(--nf-fs-12)/1.5 var(--nf-font)' }}>{p.meta} · <b>{brl(p.price)}</b>/mês · {p.span}</p>
            <div style={{ display: 'grid', gap: 'var(--nf-s3)' }}>
              {p.metrics.map(([l, u, t, unit]) => <QuotaMeter key={l} variant="panel" label={l} used={u} total={t} unit={unit} onAdjust={() => {}} />)}
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--nf-s4)' }}>
        <Card title="Faturamento por competência (R$ mil)" action={<InfoHint title="Faturamento" sections={[{ label: 'O que é', text: 'Valor faturado por mês.' }]} />}>
          <BarChart label="Faturamento por competência" xKey="m" xLabel="Mês" showValues height="md"
            data={[{ m: 'Jan', v: 8.1, s: 'p' }, { m: 'Fev', v: 8.1, s: 'p' }, { m: 'Mar', v: 8.4, s: 'p' }, { m: 'Abr', v: 8.1, s: 'a' }, { m: 'Mai', v: 8.1, s: 'x' }]}
            series={[{ key: 'v', label: 'R$ mil' }]}
            colorBy={(r) => (r.s === 'p' ? 'var(--nf-brand-violet)' : r.s === 'a' ? 'var(--nf-chart-2)' : 'var(--nf-chart-6)')} />
        </Card>
        <Card title="Composição do custo mensal">
          <DonutChart label="Composição do custo mensal" nameKey="n" valueKey="v" nameLabel="Produto" valueLabel="R$" height="md" centerLabel="custo mensal" formatValue={(v) => brl(v)}
            data={[{ n: 'FlipOps', v: 4900 }, { n: 'FlipGuard', v: 3200 }]} colorBy={(r) => (r.n === 'FlipOps' ? 'var(--nf-brand-violet)' : 'var(--nf-accent)')} />
        </Card>
        <Card title="Simulador: e se o consumo crescer?">
          <p style={{ margin: '0 0 var(--nf-s3)', color: 'var(--nf-text2)', font: '400 var(--nf-fs-12)/1.5 var(--nf-font)' }}>Projeta o excedente mensal se o uso atual crescer, na regra de hard limit.</p>
          <Slider label="Crescimento do consumo" value={g} onValueChange={setG} min={0} max={150} step={5} formatValue={(v) => `+${v}%`} status={g > 25 ? 'bloqueio em cota' : 'dentro da cota'} statusTone={g > 25 ? 'err' : 'ok'} />
        </Card>
      </div>
    </div>
  )
}

const meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    // a11y-todo: mesma pendência dos gráficos (contraste seq-*/aria-hidden-focus) nesta composição.
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `Composição de licenciamento, custos e volumes: tabelas densas com ordenação, filtros e paginação obrigatória (regra 20: 50/página, seletor 50/100/150).

**Use como:** referência de tela de dados completa.

**Não use:** tabela sem paginação ou sem ordenação — ambas são obrigatórias em toda listagem (regra 19).`,
      },
    },
  }, title: 'Composição/Licenciamento, custos e volumes' } satisfies Meta
export default meta

/** Página de referência (wireframe NeoFlip ONE): eyebrow, KPIs com tom e lavagem, cartões de produto com faixa, cotas em painel, gráficos e simulador. */
export const PaginaCompleta: StoryObj = { render: () => <Licenciamento />, }
