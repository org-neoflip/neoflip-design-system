import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { DashboardGrid, Kpi, Progress } from '@org-neoflip/ui'
import type { DashboardWidget } from '@org-neoflip/ui'

/**
 * Personalização de painel/dashboard (regra 38).
 *
 * O usuário molda o próprio workspace: reordena painéis arrastando — ou pelas setas, a
 * alternativa completa a arrastar (regra 3) — redimensiona em três larguras (pequeno/médio/
 * grande) e oculta o que não usa, com restauração de um clique em "Painéis ocultos".
 * Toda mudança sai pelo onChange e o PRODUTO persiste por usuário; a posição e o resultado
 * de cada ação são anunciados a leitores de tela. Os controles aparecem no hover e estão
 * sempre acessíveis por teclado (focus-within).
 */

const meta: Meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `DashboardGrid: painel moldável pelo usuário (regra 38) — reordenação por arrastar **e por botões** (alternativa obrigatória a arrastar, WCAG 2.1.1), larguras discretas, ocultar/exibir.

**Não use:** arrastar como única forma de reordenar; persistência fica a cargo do produto.`,
      },
    },
  }, title: 'Padrões/Dashboard personalizável' }
export default meta

type Story = StoryObj

const INICIAL: DashboardWidget[] = [
  { id: 'receita', title: 'Receita do mês', size: 'sm', children: <Kpi label="Receita" value="R$ 205k" /> },
  { id: 'clientes', title: 'Clientes ativos', size: 'sm', children: <Kpi label="Ativos" value="42" /> },
  { id: 'sla', title: 'SLA da semana', size: 'sm', children: <div><p style={{ margin: '0 0 var(--nf-s2)', fontSize: 'var(--nf-fs-14)' }}>87% dentro do prazo</p><Progress label={<span className="nf-sr-only">SLA da semana</span>} value={87} /></div> },
  { id: 'funil', title: 'Funil comercial', size: 'md', children: <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)' }}>Aqui entraria o gráfico do funil — num produto, qualquer conteúdo vai no painel.</p> },
  { id: 'atendimentos', title: 'Atendimentos abertos', size: 'md', children: <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)' }}>Lista de chamados em aberto, com o selo de SLA de cada um.</p> },
]

function Workspace() {
  const [widgets, setWidgets] = useState(INICIAL)
  const [hidden, setHidden] = useState<string[]>(['atendimentos'])
  return (
    <div>
      <p style={{ color: 'var(--nf-text2)', fontSize: 'var(--nf-fs-14)', maxWidth: 760 }}>
        Arraste um painel para reordenar ou use as setas no cabeçalho; o botão de redimensionar
        cicla pequeno → médio → grande; o olho oculta. Num produto, a preferência é gravada por usuário.
      </p>
      <DashboardGrid
        ariaLabel="Workspace"
        widgets={widgets}
        hidden={hidden}
        onChange={(w, h) => { setWidgets([...w]); setHidden([...h]) }}
      />
    </div>
  )
}

export const PainelMoldavel: Story = { render: () => <Workspace /> }
