import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, CardSkeleton, ChartSkeleton, EmptyState, ErrorState, KpiSkeleton, TableSkeleton } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Estados de dados: \`EmptyState\` (vazio explica o que falta e como começar), \`ErrorState\` (erro com ação de recuperação), skeletons de carregamento por tipo de conteúdo.

**Use:** skeleton com a forma do conteúdo, nunca spinner isolado em tabela/cartão.

**Não use:** tela em branco no vazio; mensagem de erro genérica sem próximo passo.`,
      },
    },
  }, title: 'Dados/Estados' } satisfies Meta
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
