import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Rocket, Shield, ScanSearch } from 'lucide-react'
import { NotificationBell, OrgSwitcher, ProductCard } from '@org-neoflip/ui'
import { productGradients } from '@org-neoflip/brands'

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    // a11y-todo: landmark-unique — cartões com mesmo título viram landmarks duplicados nesta composição; exige decisão: Card como landmark (section+aria-label) ou não.
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `A casca do produto: sidebar, header e área de conteúdo compostos como no wireframe NeoFlip ONE.

**Use como:** referência de montagem de página inteira e ponto de partida de novos produtos.

**Não use:** como componente copiável — é composição de exemplo; as peças individuais (Sidebar, PageHeader) têm stories próprias.`,
      },
    },
  }, title: 'Casca do produto (wireframe)' }
export default meta
type Story = StoryObj

const ORGS = [
  { slug: 'alpha-prod', name: 'Empresa Alpha — Produção', env: 'Produção' },
  { slug: 'alpha-homol', name: 'Empresa Alpha — Homologação', env: 'Homologação' },
  { slug: 'beta', name: 'Beta Serviços — Produção', env: 'Produção' },
]

export const TopoDaPlataforma: Story = {
  name: 'Seletor de organização + sino',
  render: function Demo() {
    const [org, setOrg] = useState('alpha-prod')
    const [def, setDef] = useState('alpha-prod')
    return (
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 24 }}>
        <OrgSwitcher orgs={ORGS} current={org} defaultOrg={def} onSwitch={setOrg} onSetDefault={setDef} />
        <NotificationBell
          items={[
            { key: '1', icon: <AlertTriangle size={15} />, text: 'FlipOps: Contas Cloud acima de 80% da cota', tone: 'warn', unread: true },
            { key: '2', icon: <CheckCircle2 size={15} />, text: 'Fatura de Novembro paga com sucesso', tone: 'ok', unread: true },
            { key: '3', icon: <Shield size={15} />, text: 'FlipGuard: novo relatório de conformidade disponível', tone: 'info' },
          ]}
        />
        <span style={{ color: 'var(--nf-text-muted)', fontSize: 'var(--nf-fs-13)' }}>← clique nos dois: estrela define a organização padrão do login</span>
      </div>
    )
  },
}

const GRADIENTES = productGradients

export const CardsDeProduto: Story = {
  name: 'Marketplace + continue de onde parou',
  render: () => (
    <div style={{ display: 'grid', gap: 24, padding: 24, maxWidth: 980 }}>
      <section>
        <h3 style={{ margin: '0 0 var(--nf-s3)', font: '800 var(--nf-fs-16) var(--nf-font-display)' }}>Continue de onde parou</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <ProductCard variant="strip" name="FlipOps" icon={<Rocket />} gradient={GRADIENTES.flipops} onOpen={() => {}} />
          <ProductCard variant="strip" name="FlipGuard" icon={<Shield />} gradient={GRADIENTES.flipguard} onOpen={() => {}} />
        </div>
      </section>
      <section>
        <h3 style={{ margin: '0 0 var(--nf-s3)', font: '800 var(--nf-fs-16) var(--nf-font-display)' }}>Marketplace</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <ProductCard name="FlipOps" icon={<Rocket />} gradient={GRADIENTES.flipops}
            tagline="FinOps executivo multicloud: inventário, desperdício e governança de custo."
            price={<>a partir de <b>R$ 1.900/mês</b></>} badge={<span style={{ fontSize: 'var(--nf-fs-11)', color: 'var(--nf-ok)', fontWeight: 700 }}>Licenciado</span>} />
          <ProductCard name="FlipGuard" icon={<Shield />} gradient={GRADIENTES.flipguard}
            tagline="GRC contínuo de segurança: riscos, frameworks e evidências."
            price={<>a partir de <b>R$ 1.400/mês</b></>} />
          <ProductCard name="FlipMine" icon={<ScanSearch />} gradient={GRADIENTES.flipmine}
            tagline="Mineração de processos e descoberta de automações."
            price={<><b>Teste 14 dias grátis</b></>} />
        </div>
      </section>
    </div>
  ),
}
