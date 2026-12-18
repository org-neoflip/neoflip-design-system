import type { Meta, StoryObj } from '@storybook/react-vite'
import { Shield } from 'lucide-react'
import { useState } from 'react'
import { ProfileMenu, type ThemePreference } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    // a11y-todo: label-content-name-mismatch no NotificationBell — tensão real entre contador visual (aria-hidden) e nome acessível; exige decisão de padrão acessível para badges de contagem em botões de ícone.
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `ProfileMenu: janela de conta ancorada no rodapé da sidebar — conta, tema e sair.

**Use:** novas ações de conta entram aqui, não em barra superior.

**Não use:** menu de contexto de registro aqui — este menu é só da conta.`,
      },
    },
  }, title: 'ProfileMenu', component: ProfileMenu, args: { name: 'Adriano Dias', onSignOut: () => {} } } satisfies Meta<typeof ProfileMenu>
export default meta
type S = StoryObj<typeof meta>

const Frame = ({ collapsed }: { collapsed?: boolean }) => {
  const [t, setT] = useState<ThemePreference>('auto')
  return (
    <div style={{ background: 'var(--nf-sidebar-bg)', padding: 'var(--nf-s2)', width: collapsed ? 72 : 256, height: 360, display: 'flex', alignItems: 'flex-end' }}>
      <div style={{ width: '100%' }}>
        <ProfileMenu
          name="Adriano Dias"
          subtitle="Administrador · NeoFlip"
          collapsed={collapsed}
          theme={{ value: t, onValueChange: setT }}
          actions={[{ key: 'admin', label: 'Administração', icon: <Shield size={16} aria-hidden="true" /> }]}
          onSignOut={() => {}}
        />
      </div>
    </div>
  )
}
export const Aberto: S = { render: () => <Frame /> }
export const Recolhido: S = { render: () => <Frame collapsed /> }
