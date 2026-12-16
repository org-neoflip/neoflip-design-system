import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, CardSkeleton, ChartSkeleton, EmptyState, ErrorState, KpiSkeleton, TableSkeleton } from '@org-neoflip/ui'

const meta = { title: 'Dados/Estados' } satisfies Meta
export default meta
type S = StoryObj

export const Estados: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--nf-s6)', gridTemplateColumns: '1fr 1fr' }}>
      <ErrorState title="Não foi possível carregar os custos" description="A conexão com o provedor falhou. Tente novamente; se persistir, fale com o administrador." action={<Button size="sm">Tentar novamente</Button>} />
      <EmptyState title="Nenhum conector ainda" description="Conecte AWS, Azure ou GCP para o inventário aparecer aqui." action={<Button size="sm">Conectar provedor</Button>} />
      <TableSkeleton rows={4} />
      <div style={{ display: 'grid', gap: 'var(--nf-s4)' }}><KpiSkeleton /><ChartSkeleton /><CardSkeleton /></div>
    </div>
  ),
}
