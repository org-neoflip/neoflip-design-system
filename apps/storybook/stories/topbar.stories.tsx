import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Bell, Moon } from 'lucide-react'
import { Badge, Button, CommandPalette, Topbar, type CommandItem } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Topbar: barra superior do shell — busca universal à esquerda (abre a paleta Ctrl+K), ações à direita. Prop \`leading\` recebe o que ficar antes da busca (menu mobile, seletor de produto).

**Use:** em todo produto, como única barra superior; o título da página NÃO entra aqui — mora no PageHeader do conteúdo.

**Não use:** título de página, breadcrumbs ou ações primárias de página (elas ficam no PageHeader).`,
      },
    },
  }, title: 'Topbar', component: Topbar } satisfies Meta<typeof Topbar>
export default meta
type S = StoryObj<typeof meta>

const ITEMS: CommandItem[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Páginas', run: () => {} },
  { id: 'riscos', label: 'Riscos', group: 'Páginas', run: () => {} },
  { id: 'export', label: 'Exportar relatório', group: 'Ações', run: () => {} },
]

export const Padrao: S = {
  name: 'Busca universal + ações',
  render: function Demo() {
    const [open, setOpen] = useState(false)
    return (
      <div style={{ border: '1px solid var(--nf-border)', borderRadius: 'var(--nf-r-lg)', overflow: 'hidden' }}>
        <Topbar onSearch={() => setOpen(true)} searchPlaceholder="Buscar páginas e ações…">
          <Badge status="neutral">BRL</Badge>
          <Button variant="ghost" aria-label="Notificações"><Bell size={16} aria-hidden /></Button>
          <Button variant="ghost" aria-hidden tabIndex={-1}><Moon size={16} aria-hidden /></Button>
        </Topbar>
        <CommandPalette items={ITEMS} open={open} onOpenChange={setOpen} />
        <div style={{ padding: 'var(--nf-s6)', color: 'var(--nf-muted)', fontSize: 'var(--nf-fs-13)' }}>
          Área de conteúdo — o título da página aparece no PageHeader abaixo, não aqui.
        </div>
      </div>
    )
  },
}

export const SemBusca: S = {
  name: 'Sem busca (só ações)',
  args: { children: <Badge status="neutral">Demo</Badge> },
}

export const ComLeading: S = {
  name: 'Com conteúdo à esquerda (leading)',
  render: () => (
    <Topbar
      leading={<Button variant="ghost">☰ Menu</Button>}
      onSearch={() => {}}
      searchPlaceholder="Buscar telas, produtos, ações…"
    >
      <Badge status="neutral">NeoFlip ONE</Badge>
    </Topbar>
  ),
}
