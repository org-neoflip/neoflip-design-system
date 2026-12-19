import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, CommandPalette, ConfirmDialog, Drawer, FormField, FormSection, Input, type CommandItem } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Drawer e CommandPalette: camadas flutuantes sobre a página — é aqui que o vidro é permitido (regra 5).

**Use:** Drawer para detalhe e cadastro longo (3+ campos, em FormSection) sem sair da listagem; modal Dialog variant form para cadastro curto; paleta para ações globais.

**Não use:** modal dentro de modal; drawer para confirmação destrutiva (isso é ConfirmDialog).`,
      },
    },
  }, title: 'Camadas/Drawer e paleta' } satisfies Meta
export default meta
type S = StoryObj

export const DrawerLateral: S = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir detalhe</Button>
        <Drawer open={open} onOpenChange={setOpen} title="Projeto Alpha" description="Detalhe sem sair da lista" footer={<Button size="sm">Salvar</Button>}>
          <p>Conteúdo do detalhe: propriedades, histórico e ações rápidas do item.</p>
        </Drawer>
      </>
    )
  },
}

export const DrawerDeFormulario: S = {
  name: 'Drawer de cadastro (seções + legenda de obrigatórios)',
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Novo ativo</Button>
        <Drawer
          open={open}
          onOpenChange={setOpen}
          title="Novo ativo"
          description="Preencha os dados do ativo."
          requiredNote
          footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button><Button variant="primary" onClick={() => setOpen(false)}>Salvar</Button></>}
        >
          <FormSection title="Identificação">
            <FormField label="Nome" required><Input placeholder="Ex.: Servidor de produção" /></FormField>
            <FormField label="Tipo" required><Input placeholder="Selecione…" /></FormField>
          </FormSection>
          <FormSection title="Responsabilidade" columns={2}>
            <FormField label="Responsável"><Input placeholder="Nome do gestor" /></FormField>
            <FormField label="Localização"><Input placeholder="Datacenter" /></FormField>
          </FormSection>
        </Drawer>
      </>
    )
  },
}

const ITEMS: CommandItem[] = [
  { id: '1', label: 'Visão geral', group: 'Páginas', hint: 'Dashboard executivo', run: () => {} },
  { id: '2', label: 'Inventário de custos', group: 'Páginas', run: () => {} },
  { id: '3', label: 'Novo usuário', group: 'Ações', shortcut: 'ctrl+u', run: () => {} },
  { id: '4', label: 'Exportar CSV', group: 'Ações', run: () => {} },
]

export const PaletaDeComandos: S = {
  render: () => {
    const [open, setOpen] = useState(true)
    return (
      <>
        <p>Abra com Ctrl+K ou pelo botão: <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>Abrir paleta</Button></p>
        <CommandPalette items={ITEMS} open={open} onOpenChange={setOpen} />
      </>
    )
  },
}

export const ConfirmacaoDeExclusao: S = {
  name: 'Confirmação de exclusão (regra 22)',
  render: () => {
    const [open, setOpen] = useState(false)
    const [feita, setFeita] = useState(false)
    return (
      <>
        <p>
          Excluir, remover ou revogar nunca acontece no clique: sempre abre o <code>ConfirmDialog</code>.{' '}
          <Button size="sm" variant="danger" onClick={() => setOpen(true)}>Excluir cliente…</Button>{' '}
          {feita ? <strong>Excluído (simulação).</strong> : null}
        </p>
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Excluir cliente?"
          description="O cliente Alpha e os vínculos dele serão removidos. Essa ação não pode ser desfeita."
          onConfirm={async () => { await new Promise((r) => setTimeout(r, 600)); setFeita(true) }}
        />
      </>
    )
  },
}
