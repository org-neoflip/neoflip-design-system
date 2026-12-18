import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { AiAction, AiPanel, AiPrompt, AiText, Badge, Card, ChatComposer, ChatListItem, ChatMessageData, ChatTranscript, InfoHint, Kanban, SlaBadge } from '@org-neoflip/ui'
import type { KanbanItem } from '@org-neoflip/ui'

/**
 * Os três grandes padrões de interação (regras 29, 30 e 31).
 *
 * - `Kanban` (regra 29): arrastar é acelerador, nunca o único caminho — todo cartão se move
 *   também por teclado e pelo menu "Mover para…". Posição e destino são anunciados.
 * - Chat (regra 30): conversa se apresenta como conversa — bolhas por autor com nome e hora,
 *   compositor com Enter para enviar, lista de atendimentos com status e SLA.
 * - `AiPanel` (regra 31): toda superfície de IA se identifica ("Gerado por IA"), a recomendação
 *   vem com a ação e o usuário decide — a IA nunca executa sozinha.
 */

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Kanban (arrastar + alternativa completa por teclado/menu, regra 29), família Chat e AiPanel — toda superfície de IA identificada, com o usuário sempre decidindo (regra 31).

**Não use:** drag-and-drop sem alternativa; IA agindo sem confirmação do usuário em ação de escrita.`,
      },
    },
  }, title: 'Padrões/Kanban, chat e IA' }
export default meta

type Story = StoryObj

const COLUNAS = [
  { key: 'novo', title: 'Novo' },
  { key: 'analise', title: 'Em análise' },
  { key: 'proposta', title: 'Proposta' },
  { key: 'ganho', title: 'Ganho' },
]

const INICIAL: KanbanItem[] = [
  { id: '1', column: 'novo', title: 'Padaria Central — 12 estações', meta: 'R$ 3.400/mês', badge: <Badge status="info">trial</Badge> },
  { id: '2', column: 'novo', title: 'Clínica Vida — migração OCI', meta: 'R$ 8.900/mês' },
  { id: '3', column: 'analise', title: 'Escola Futuro — 400 alunos', meta: 'R$ 5.200/mês', badge: <SlaBadge state="risk">80% do prazo</SlaBadge> },
  { id: '4', column: 'analise', title: 'Transportadora Norte', meta: 'R$ 12.000/mês' },
  { id: '5', column: 'proposta', title: 'Rede Farmácia Bem — 3 lojas', meta: 'R$ 6.700/mês' },
  { id: '6', column: 'ganho', title: 'Contábil Prisma', meta: 'R$ 4.100/mês', badge: <Badge status="ok">fechado</Badge> },
]

function FunilComercial() {
  const [items, setItems] = useState(INICIAL)
  return (
    <div>
      <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)', maxWidth: 760 }}>
        Arraste os cartões entre colunas — ou use o teclado: Tab até o cartão, Enter no menu
        "Mover para…" e escolha a coluna. Toda posição e todo movimento são anunciados a leitores de tela.
      </p>
      <Kanban
        ariaLabel="Funil de oportunidades"
        columns={COLUNAS}
        items={items}
        onMove={(id, col) => setItems((atual) => atual.map((x) => (x.id === id ? { ...x, column: col } : x)))}
        columnFooter={(col, xs) => `${xs.length} ${xs.length === 1 ? 'oportunidade' : 'oportunidades'}`}
      />
    </div>
  )
}

export const FunilKanban: Story = { render: () => <FunilComercial /> }

const MENSAGENS: ChatMessageData[] = [
  { id: '1', author: 'customer', authorName: 'Marcos (cliente)', text: 'Bom dia! A fatura de janeiro veio com valor diferente do contrato. Consegue verificar?', at: '09:12' },
  { id: '2', author: 'agent', authorName: 'Ana Paula', text: 'Bom dia, Marcos! Vou verificar agora. Você pode me dizer o número da fatura?', at: '09:15' },
  { id: '3', author: 'customer', authorName: 'Marcos (cliente)', text: 'É a 2026-0142.', at: '09:18' },
  { id: '4', author: 'system', authorName: 'Sistema', text: 'Ana Paula alterou o status para "em atendimento".', at: '09:19' },
  { id: '5', author: 'agent', authorName: 'Ana Paula', text: 'Achei: o reajuste anual entrou antes da data combinada. Já corrigi e a fatura nova sai ainda hoje — você recebe por e-mail.', at: '09:31' },
]

function Atendimento() {
  const [msgs, setMsgs] = useState(MENSAGENS)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'calc(var(--nf-s12) * 6) 1fr', gap: 'var(--nf-s4)', maxWidth: 980 }}>
      <div style={{ display: 'grid', gap: 'var(--nf-s2)', alignContent: 'start' }}>
        <ChatListItem
          title="Marcos Silva"
          identifier="atendimento 248"
          preview="Achei: o reajuste anual entrou antes da data…"
          time="09:31"
          tone="warn"
          unread={2}
          badges={<SlaBadge state="risk">40 min</SlaBadge>}
          onOpen={() => undefined}
        />
        <ChatListItem
          title="Carla Nunes"
          identifier="atendimento 247"
          preview="Perfeito, muito obrigada!"
          time="ontem"
          person="Bruno"
          badges={<Badge status="ok">resolvido</Badge>}
          onOpen={() => undefined}
        />
      </div>
      <Card title="Marcos Silva — fatura com valor divergente">
        <div style={{ display: 'grid', gap: 'var(--nf-s3)' }}>
          <ChatTranscript messages={msgs} />
          <ChatComposer
            context={<>Atendendo como <strong>Ana Paula</strong> — online</>}
            onSend={(text) =>
              setMsgs((atual) => [...atual, { id: String(Date.now()), author: 'agent', authorName: 'Ana Paula', text, at: 'agora' }])
            }
          />
        </div>
      </Card>
    </div>
  )
}

export const TelaDeAtendimento: Story = { render: () => <Atendimento /> }

function Copiloto() {
  const [resposta, setResposta] = useState(false)
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-s4)', maxWidth: 640 }}>
      <AiPanel title="Resumo do atendimento 248">
        <AiText>
          Cliente questionou divergência na fatura 2026-0142. A causa foi o reajuste anual aplicado
          antes da data contratual; a atendente corrigiu e a fatura reemitida sai hoje. O cliente
          ficou satisfeito com a previsão, mas vale confirmar o recebimento.
        </AiText>
        <AiAction
          recommendation="Enviar e-mail de acompanhamento amanhã confirmando o recebimento da fatura corrigida."
          actionLabel="Agendar acompanhamento"
          onAction={() => alert('agendado — a ação é sempre do usuário, nunca da IA sozinha')}
        />
      </AiPanel>
      <Card title="Pergunte ao Copilot" action={<InfoHint title="Copilot" sections={[
        { label: 'O que é', text: 'Assistente que responde sobre os dados do seu workspace. Tudo aqui é gerado por IA e precisa ser verificado antes de valer.' },
        { label: 'Como usar', text: 'Pergunte em linguagem natural. Clique nas sugestões ou escreva a sua.' },
      ]} />}>
        <div style={{ display: 'grid', gap: 'var(--nf-s3)' }}>
          {resposta ? (
            <AiText>
              Você tem 3 atendimentos em risco de SLA: 248 (40 min), 236 (1h20) e 229 (2h).
              O 248 é o mais urgente — o cliente é enterprise e o prazo estoura ainda hoje.
              <em> (resposta de demonstração — verifique sempre os dados reais)</em>
            </AiText>
          ) : null}
          <AiPrompt
            onAsk={() => setResposta(true)}
            suggestions={['O que pede minha atenção agora?', 'Como está o SLA da semana?', 'Quais clientes não interagem há 30 dias?']}
          />
        </div>
      </Card>
    </div>
  )
}

export const PainelDeIa: Story = { render: () => <Copiloto /> }
