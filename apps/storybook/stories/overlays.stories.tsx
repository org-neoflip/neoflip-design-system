import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, CommandPalette, ConfirmDialog, Drawer, type CommandItem } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Drawer e CommandPalette: camadas flutuantes sobre a página — é aqui que o vidro é permitido (regra 5).

**Use:** Drawer para detalhe/edição sem sair da listagem; paleta para ações globais.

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
