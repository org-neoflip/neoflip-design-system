import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button, CommandPalette, Drawer, type CommandItem } from '@org-neoflip/ui'

const meta = { title: 'Camadas/Drawer e paleta' } satisfies Meta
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
