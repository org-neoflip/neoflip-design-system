import type { Meta, StoryObj } from '@storybook/react-vite'
import { Blocks, Bot, Home, Palette, Users, Wallet } from 'lucide-react'
import { useState } from 'react'
import { ProfileMenu, Sidebar, type SidebarGroup, type ThemePreference } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `Sidebar: navegação principal recolhível, hover em marinho suave (\`sidebar-hover\`, nunca violeta — regra 6), perfil sempre no rodapé.

**Use:** item ativo com indicação clara além da cor.

**Não use:** mais de dois níveis de hierarquia; hover genérico de botão nos itens.`,
      },
    },
  }, title: 'Sidebar', component: Sidebar, args: { groups: [], collapsed: false, onCollapsedChange: () => {} } } satisfies Meta<typeof Sidebar>
export default meta
type S = StoryObj<typeof meta>

const ic = (I: typeof Home) => <I size={18} aria-hidden="true" />

export const Padrao: S = {
  render: () => {
    const [collapsed, setCollapsed] = useState(false)
    const [theme, setTheme] = useState<ThemePreference>('auto')
    const [cur, setCur] = useState('guia')
    const item = (key: string, label: string, I: typeof Home) => ({
      key, label, icon: ic(I), href: `#${key}`, active: cur === key,
      onSelect: (e: { preventDefault(): void }) => { e.preventDefault(); setCur(key) },
    })
    const groups: SidebarGroup[] = [
      { key: 'v', label: 'Visão', items: [item('inicio', 'Início', Home)] },
      { key: 'g', label: 'Gestão', items: [{ ...item('clientes', 'Clientes', Users), children: [{ key: 'proj', label: 'Projetos', href: '#proj', active: cur === 'proj', onSelect: (e: { preventDefault(): void }) => { e.preventDefault(); setCur('proj') } }] }, item('fin', 'Financeiro', Wallet)] },
      { key: 'ia', label: 'Ecossistema de IA', items: [item('ia', 'Catálogo de IA', Bot)] },
      { key: 'k', label: 'Conhecimento', items: [item('guia', 'Guia de Marcas', Palette), item('arq', 'Arquitetura do Ecossistema', Blocks), item('long', 'Um nome de item bem longo que precisa quebrar em duas linhas', Blocks)] },
    ]
    return (
      <div style={{ height: '100vh' }}>
        <Sidebar
          groups={groups}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          brand={<span>{collapsed ? 'NF' : 'NeoFlip Hub'}</span>}
          footer={<ProfileMenu name="Adriano Dias" subtitle="Administrador · NeoFlip" collapsed={collapsed} theme={{ value: theme, onValueChange: setTheme }} onSignOut={() => {}} />}
        />
      </div>
    )
  },
}
