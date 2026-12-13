import type { Meta, StoryObj } from '@storybook/react-vite'
import { FolderOpen } from 'lucide-react'
import { Button, Card, EmptyState, Kpi, PageHeader, Skeleton, Spinner } from '@org-neoflip/ui'

const meta = { title: 'Página', component: PageHeader, args: { title: 'Clientes' } } satisfies Meta<typeof PageHeader>
export default meta
type S = StoryObj<typeof meta>

export const Cabecalho: S = {
  args: {
    title: 'Clientes & Projetos',
    subtitle: 'Carteira ativa, contratos e responsáveis',
    help: 'Lista os clientes ativos e os projetos de cada um.\nUse o botão Novo cliente para cadastrar.',
    related: <a href="#flipmine">FlipMine</a>,
    actions: (
      <>
        <Button variant="secondary">Exportar CSV</Button>
        <Button variant="primary">Novo cliente</Button>
      </>
    ),
  },
}

export const Indicadores: S = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(calc(var(--nf-s12) * 4), 1fr))', gap: 16 }}>
      <Kpi label="Receita do mês" value="R$ 1,2 mi" sub="+8% sobre o mês anterior" tone="ok" hint="Soma das notas emitidas no mês corrente." />
      <Kpi label="Projetos ativos" value="18" sub="3 precisam de atenção" tone="warn" />
      <Kpi label="Margem" value="31%" sub="Meta: 35%" tone="err" />
      <Kpi label="Clientes" value="42" tone="accent" />
    </div>
  ),
}

export const Vazio: S = {
  render: () => (
    <Card>
      <EmptyState
        icon={<FolderOpen size={24} />}
        title="Nenhum projeto cadastrado ainda"
        description="Cadastre o primeiro projeto para acompanhar prazo, margem e responsáveis."
        action={<Button variant="primary">Novo projeto</Button>}
      />
    </Card>
  ),
}

export const Carregando: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 420 }} aria-busy="true">
      <Spinner />
      <Skeleton shape="text" width="60%" />
      <Skeleton shape="rect" />
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Skeleton shape="circle" />
        <Skeleton shape="text" />
      </div>
    </div>
  ),
}
