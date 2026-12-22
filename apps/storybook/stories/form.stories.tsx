import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox, FormField, Input, Select, Switch, Textarea } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `FormField + Input/Textarea/Select/Checkbox/Switch: rótulo sempre visível, obrigatório com asterisco, erro em texto com ícone (regra 23).

**Use:** validação no blur e no submit; mensagens específicas.

**Não use:** placeholder como rótulo; erro só em vermelho sem texto.`,
      },
    },
  }, title: 'Formulário', component: FormField, args: { label: 'Nome', children: <Input /> } } satisfies Meta<typeof FormField>
export default meta
type S = StoryObj<typeof meta>

export const Campo: S = { args: { label: 'Nome do cliente', hint: 'Como aparece no contrato', children: <Input placeholder="Ex.: Banco BBC" /> } }
export const Obrigatorio: S = { args: { label: 'E-mail', required: true, children: <Input type="email" required /> } }
export const ComErro: S = { args: { label: 'E-mail', error: 'Informe um e-mail válido', children: <Input defaultValue="joao@" /> } }
export const Desabilitado: S = { args: { label: 'Código', disabled: true, children: <Input defaultValue="NF-001" /> } }
export const Densidade: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <FormField label="Padrão (40 px)"><Input /></FormField>
      <FormField label="Denso (32 px)"><Input size="sm" /></FormField>
    </div>
  ),
}
export const Senha: S = { args: { label: 'Senha', required: true, children: <Input type="password" autoComplete="current-password" defaultValue="demo1234" /> } }
export const VariasLinhas: S = { args: { label: 'Observações', children: <Textarea /> } }
export const ListaSuspensa: S = {
  args: {
    label: 'Status',
    children: (
      <Select
        placeholder="Escolha um status"
        options={[
          { value: 'ativo', label: 'Ativo' },
          { value: 'pausado', label: 'Pausado' },
          { value: 'encerrado', label: 'Encerrado' },
        ]}
      />
    ),
  },
}
export const Marcacoes: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Checkbox label="Receber relatório semanal" />
      <Checkbox label="Selecionar todos" indeterminate />
      <Switch label="Notificações por e-mail" defaultChecked />
    </div>
  ),
}
