import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge, Card, Kpi, QuotaMeter } from '@org-neoflip/ui'
import { BarChart, DonutChart } from '@org-neoflip/charts'

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    // a11y-todo: mesma pendência dos gráficos nesta composição.
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `Composição de licenças e consumo do wireframe: medidores de quota, uso por estação e alertas de limite.

**Use:** QuotaMeter para consumo contra limite contratado.

**Não use:** percentual sem os números absolutos ao lado.`,
      },
    },
  }, title: 'Composições/Licenças e consumo (wireframe)' }
export default meta
type Story = StoryObj

const painelQuota: React.CSSProperties = {
  padding: 'var(--nf-s4)',
  borderRadius: 'var(--nf-r-lg)',
  background: 'var(--nf-surface2)',
  display: 'grid',
  gap: 'var(--nf-s3)',
}

function ProdutoLicenca({ nome, modelo, valor, vigencia, quotas }: {
  nome: string; modelo: string; valor: string; vigencia: string
  quotas: { label: string; used: number; total: number; warn?: string }[]
}) {
  return (
    <Card
      title={<span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{nome} <Badge status="ok">Ativo</Badge></span>}
      action={<span style={{ font: '400 var(--nf-fs-13) var(--nf-font)', color: 'var(--nf-text2)' }}>{modelo} · <b style={{ color: 'var(--nf-text)' }}>{valor}/mês</b> · {vigencia}</span>}
    >
      <div style={{ display: 'grid', gap: 'var(--nf-s3)' }}>
        {quotas.map((quota) => (
          <div key={quota.label} style={painelQuota}>
            <QuotaMeter
              label={quota.label}
              used={quota.used}
              total={quota.total}
              unit="unidades"
              onAdjust={() => {}}
              sub={quota.warn ? <Badge status="warn">{quota.warn}</Badge> : undefined}
            />
          </div>
        ))}
      </div>
    </Card>
  )
}

export const LicencasEConsumo: Story = {
  name: 'Tela completa (valide o acabamento)',
  render: () => (
    <div style={{ display: 'grid', gap: 20, padding: 24, maxWidth: 1180, background: 'var(--nf-bg)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <Kpi tone="accent" label="Custo mensal estimado" value="R$ 8.100,00" sub="2 produto(s) licenciado(s)" />
        <Kpi tone="ok" label="Produtos ativos" value="2 de 3" sub="da família NeoFlip" />
        <Kpi tone="warn" label="Alertas de cota" value="1" sub="FlipOps: Contas Cloud Monitoradas" />
        <Kpi tone="info" label="Ciclo contratual" value="Anual" sub="renovação em Dez/2026" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <ProdutoLicenca nome="FlipOps" modelo="Híbrido: Base + Cota" valor="R$ 4.900,00" vigencia="01/2025 → 12/2026"
          quotas={[
            { label: 'Contas Cloud Monitoradas', used: 8, total: 10, warn: 'Atenção: acima de 80%' },
            { label: 'Usuários Ativos', used: 12, total: 25 },
          ]} />
        <ProdutoLicenca nome="FlipGuard" modelo="Por Volume" valor="R$ 3.200,00" vigencia="03/2025 → 12/2026"
          quotas={[
            { label: 'Ativos Auditados', used: 420, total: 1000 },
            { label: 'Usuários Ativos', used: 6, total: 15 },
          ]} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <Card title="Faturamento por competência (R$ mil)">
          <BarChart
            label="Faturamento por competência"
            data={[
              { mes: 'Jan', valor: 8.1 }, { mes: 'Fev', valor: 8.1 }, { mes: 'Mar', valor: 8.4 },
              { mes: 'Abr', valor: 8.1 }, { mes: 'Mai', valor: 8.1 },
            ]}
            xKey="mes" series={[{ key: 'valor', label: 'Faturamento' }]}
            showValues height="sm"
            colorBy={(r) => `var(--nf-chart-${(['Jan', 'Fev', 'Mar', 'Abr', 'Mai'].indexOf(r.mes as string) % 10) + 1})`}
          />
        </Card>
        <Card title="Composição do custo mensal">
          <DonutChart
            label="Composição do custo mensal"
            data={[{ produto: 'FlipOps', valor: 4900 }, { produto: 'FlipGuard', valor: 3200 }]}
            nameKey="produto" valueKey="valor" height="sm"
            centerLabel="por mês"
            formatValue={(v) => `R$ ${v.toLocaleString('pt-BR')}`}
          />
        </Card>
      </div>
    </div>
  ),
}
