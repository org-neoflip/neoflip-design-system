import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, Breadcrumb, Kpi, QuotaMeter, Ring, StatDelta, Stepper } from '@org-neoflip/ui'
import { Sparkline } from '@org-neoflip/charts'

const meta = { title: 'Dados/Indicadores' } satisfies Meta
export default meta
type S = StoryObj

const serie = [12, 14, 11, 16, 18, 15, 21, 24]

export const KpiComTendencia: S = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--nf-s4)' }}>
      <Kpi label="Custo do mês" value="R$ 412 mil" hero size="lg" sub={<StatDelta value={-8.2} goodWhen="down" period="vs. mês anterior" />} />
      <Kpi label="Economia capturada" value="R$ 96 mil" tone="ok" sub={<span style={{ display: 'inline-flex', gap: 'var(--nf-s2)', alignItems: 'center' }}><Sparkline data={serie} label="Tendência de economia" /> últimos 8 meses</span>} />
      <Kpi label="Recursos ociosos" value="134" tone="warn" sub="12% do inventário" />
    </div>
  ),
}

export const RingEQuota: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s8)', alignItems: 'center' }}>
      <Ring value={72} label="Cobertura de tags" size={96}><span>72%</span></Ring>
      <QuotaMeter label="Licenças do portal" used={36} total={50} sub="renova em 12 dias" />
    </div>
  ),
}

export const NavegacaoEProgresso: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--nf-s6)' }}>
      <Breadcrumb items={[{ label: 'Administração', href: '#' }, { label: 'Usuários', href: '#' }, { label: 'Ana Souza' }]} />
      <Stepper current={1} steps={[{ label: 'Assessment', description: 'Diagnóstico' }, { label: 'Implementação', description: 'Remediação' }, { label: 'Prontidão', description: 'Game Day' }]} />
      <div style={{ display: 'flex', gap: 'var(--nf-s3)', alignItems: 'center' }}>
        <Avatar name="Ana Souza" />
        <Avatar name="Bruno Lima" size="sm" />
        <Avatar name="Carla Dias" size="lg" />
      </div>
    </div>
  ),
}
