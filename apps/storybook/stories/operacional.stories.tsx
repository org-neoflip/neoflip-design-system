import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, Badge, Card, SettingsRow, SlaBadge, Switch, Timeline } from '@org-neoflip/ui'
import { MessageSquare, Pencil, TriangleAlert, UserPlus } from 'lucide-react'

/**
 * Padrões operacionais do dia a dia (regras 26, 27 e 35).
 *
 * - `SettingsRow` (regra 26): configuração é lista de linhas — título, descrição do efeito
 *   e o controle à direita. Nunca interruptor sem descrição; nunca formulário gigante.
 * - `Timeline` (regra 27): histórico de um registro em linha do tempo — ícone do tipo,
 *   título, descrição, data absoluta; cronológica reversa.
 * - `SlaBadge` (regra 35): prazo com relógio, tempo visível e estado em texto — nunca só cor.
 * - `Avatar` com presença: bolinha online/ausente/offline sempre com texto acessível.
 */

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Padrões operacionais: atendimentos, SLA em risco, cadastros concluídos — feedback de rotina com severidade correta.

**Não use:** severidade alta para rotina — banaliza o alerta real.`,
      },
    },
  }, title: 'Padrões/Operacional' }
export default meta

type Story = StoryObj

export const TelaDeConfiguracoes: Story = {
  render: () => (
    <Card title="Notificações">
      <div style={{ display: 'grid' }}>
        <SettingsRow
          title="Resumo diário por e-mail"
          description="Um e-mail às 8h com o que mudou nos seus clientes. Desligar não afeta os alertas críticos."
        >
          <Switch defaultChecked label={<span className="nf-sr-only">Resumo diário por e-mail</span>} />
        </SettingsRow>
        <SettingsRow
          title="Alerta de SLA em risco"
          description="Avisa no painel e por e-mail quando um atendimento passar de 80% do prazo."
        >
          <Switch defaultChecked label={<span className="nf-sr-only">Alerta de SLA em risco</span>} />
        </SettingsRow>
        <SettingsRow
          title="Notificação de login novo"
          description="E-mail a cada acesso de um dispositivo nunca visto. Mantenha ligado — é a primeira pista de conta comprometida."
        >
          <Switch label={<span className="nf-sr-only">Notificação de login novo</span>} />
        </SettingsRow>
      </div>
    </Card>
  ),
}

export const HistoricoDoCliente: Story = {
  render: () => (
    <Card title="Linha do tempo">
      <Timeline
        items={[
          { key: '1', icon: MessageSquare, type: 'Chat', title: 'Atendimento encerrado', detail: 'Dúvida sobre fatura resolvida por Ana Paula.', at: 'hoje, 14:32', badge: <Badge status="ok">resolvido</Badge> },
          { key: '2', icon: Pencil, type: 'Edição', title: 'Dados atualizados', detail: 'Celular do contato financeiro alterado por João Paulo.', at: 'ontem, 10:15' },
          { key: '3', icon: TriangleAlert, type: 'SLA', title: 'SLA em risco', detail: 'Chamado 248 passou de 80% do prazo de primeira resposta.', at: '12/01, 09:02', badge: <SlaBadge state="risk">80% do prazo</SlaBadge> },
          { key: '4', icon: UserPlus, type: 'Cadastro', title: 'Cliente cadastrado', detail: 'Conta criada pelo conector do CRM.', at: '03/01, 16:40' },
        ]}
      />
    </Card>
  ),
}

export const SelosDeSla: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s3)', flexWrap: 'wrap', alignItems: 'center' }}>
      <SlaBadge state="ok">responde em 2h</SlaBadge>
      <SlaBadge state="risk">40 min para estourar</SlaBadge>
      <SlaBadge state="breached">estourado há 1h</SlaBadge>
      <SlaBadge state="met">respondido em 45 min</SlaBadge>
    </div>
  ),
}

export const PresencaNoAvatar: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s4)', alignItems: 'center' }}>
      <Avatar name="Ana Paula" presence="online" />
      <Avatar name="Bruno Costa" presence="away" />
      <Avatar name="Carla Dias" presence="offline" />
      <Avatar name="Sem presença" />
    </div>
  ),
}
