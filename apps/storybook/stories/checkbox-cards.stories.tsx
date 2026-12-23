import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import {
  Badge,
  Button,
  CheckboxCard,
  CheckboxCards,
  Dialog,
  FormField,
  Input,
  Select,
  type CheckboxCardOption,
} from '@org-neoflip/ui'

const PERMISSOES: CheckboxCardOption[] = [
  { value: 'usage:write', label: 'Enviar uso', description: 'Permite enviar dados de consumo do produto' },
  { value: 'catalog:read', label: 'Ler catálogo (hub-mcp)', description: 'Permite consultar o catálogo pelo MCP do Hub' },
  { value: 'jobs:run', label: 'Disparar jobs (cron)', description: 'Permite iniciar jobs agendados. Conceda só se necessário.', badge: <Badge status="warn">Executa ações</Badge> },
]

const EXPIRACAO = [
  { value: '30', label: '30 dias' },
  { value: '90', label: '90 dias (recomendado)' },
  { value: '180', label: '180 dias' },
  { value: '365', label: '1 ano' },
]

function Controlado(props: Partial<Parameters<typeof CheckboxCards>[0]>) {
  const [value, setValue] = useState<string[]>(['usage:write'])
  return (
    <CheckboxCards
      options={PERMISSOES}
      value={value}
      onValueChange={setValue}
      aria-label="Permissões do token"
      {...props}
    />
  )
}

function FormularioToken() {
  const [open, setOpen] = useState(false)
  const [escopo, setEscopo] = useState<string[]>(['usage:write'])
  const [expira, setExpira] = useState<string | null>('90')
  const selecionadas = escopo.length
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Novo token</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        variant="form"
        size="lg"
        title="Criar token de serviço"
        description="O token é exibido uma única vez. Guarde-o em local seguro."
        footerStart={<span aria-live="polite">{selecionadas} permissão(ões) selecionada(s)</span>}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button variant="primary" disabled={!selecionadas} onClick={() => setOpen(false)}>Criar token</Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 'var(--nf-s4)' }}>
          <FormField label="Nome do token" required hint="Use um nome que mostre onde o token será usado">
            <Input placeholder="Ex.: integração-faturamento" required />
          </FormField>
          <FormField label="Permissões" required hint="Conceda só o mínimo necessário para a integração">
            <CheckboxCards options={PERMISSOES} value={escopo} onValueChange={setEscopo} aria-label="Permissões do token" />
          </FormField>
          <FormField label="Expira em" required hint="Recomendado: 90 dias">
            <Select options={EXPIRACAO} value={expira} onValueChange={setExpira} width="fit" required />
          </FormField>
        </div>
      </Dialog>
    </>
  )
}

const meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `CheckboxCard e CheckboxCards: seleção múltipla em cartões quando cada opção precisa explicar a consequência — permissões, recursos e configurações.

**Use:** o conjunto controlado dentro de um \`FormField\`, com todas as opções visíveis e o cartão inteiro clicável. Em formulário de CRUD, combine com \`Dialog variant="form"\` e informe no rodapé quantas opções foram selecionadas.

**Não use:** para relação N×N grande (use \`MatrixEditor\`), para escolha exclusiva (use \`RadioGroup\`) nem para opções sem descrição (use \`Checkbox\`). A seleção é fundo tingido e conteúdo em peso — nunca cor de borda (regras 17 e 41).`,
      },
    },
  },
  title: 'Formulário/Cartões de seleção',
  component: CheckboxCards,
  args: {
    options: PERMISSOES,
    value: ['usage:write'],
    onValueChange: () => {},
    'aria-label': 'Permissões do token',
  },
} satisfies Meta<typeof CheckboxCards>
export default meta
type Story = StoryObj<typeof meta>

export const Empilhados: Story = {
  name: 'Empilhados (padrão)',
  render: () => <div style={{ width: 560 }}><Controlado /></div>,
}

export const DuasColunas: Story = {
  render: () => <div style={{ width: 760 }}><Controlado columns={2} /></div>,
}

export const CartaoIndividual: Story = {
  render: () => (
    <div style={{ width: 420 }}>
      <CheckboxCard label="Ler catálogo" description="Acesso somente leitura ao catálogo pelo MCP" defaultChecked />
    </div>
  ),
}

export const FormularioDeToken: Story = {
  name: 'Padrão: formulário de token',
  render: () => <FormularioToken />,
}

export const Interacao: Story = {
  render: () => <div style={{ width: 560 }}><Controlado /></div>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const ler = canvas.getByRole('checkbox', { name: /Ler catálogo/ })
    await userEvent.click(ler)
    await expect(ler).toBeChecked()
    await userEvent.click(canvas.getByRole('checkbox', { name: /Enviar uso/ }))
    await expect(canvas.getByRole('checkbox', { name: /Enviar uso/ })).not.toBeChecked()
  },
}
