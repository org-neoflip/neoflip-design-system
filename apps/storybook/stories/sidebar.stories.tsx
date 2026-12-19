import type { Meta, StoryObj } from '@storybook/react-vite'
import { Blocks, Bot, Home, Palette, Users, Wallet } from 'lucide-react'
import { useState } from 'react'
import { HelpCenter, ProfileMenu, Sidebar, type SidebarGroup, type ThemePreference } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `Sidebar: navegação principal recolhível, hover em marinho suave (\`sidebar-hover\`, nunca violeta — regra 6), perfil sempre no rodapé.

**Use:** item ativo com indicação clara além da cor.

**Não use:** mais de dois níveis de hierarquia; hover genérico de botão nos itens.

'Ajuda e tour' vai em \`navFooter\` — preso ao fim da navegação, ACIMA da linha divisória do rodapé; a conta (org + perfil) fica abaixo da linha.`,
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

export const SubmenuColapsavel: S = {
  args: { searchable: true },
  render: Padrao.render,
}

export const ComAjudaETour: S = {
  name: 'Rodapé com "Ajuda e tour" (regra 43)',
  render: () => {
    const [collapsed, setCollapsed] = useState(false)
    const [tours, setTours] = useState(0)
    const groups: SidebarGroup[] = [{ key: 'v', label: 'Visão', items: [{ key: 'inicio', label: 'Início', icon: ic(Home), href: '#inicio' }] }]
    return (
      <div style={{ height: '100vh' }}>
        <Sidebar
          groups={groups}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          brand={<span>{collapsed ? 'NF' : 'NeoFlip Hub'}</span>}
          navFooter={
            <HelpCenter
              collapsed={collapsed}
              onRestartTour={() => setTours((t) => t + 1)}
              topics={[
                { title: 'Como ler esta tela', body: 'Os cartões no topo resumem os números do período; a tabela abaixo traz o detalhe linha a linha.' },
                { title: 'Onde ficam as ações', body: 'Ações de linha ficam no menu ⋮ à direita; ações da página ficam no cabeçalho, à direita do título.' },
              ]}
            />
          }
          footer={
            <ProfileMenu name="Adriano Dias" subtitle="Administrador · NeoFlip" collapsed={collapsed} theme={{ value: 'auto', onValueChange: () => {} }} onSignOut={() => {}} />
          }
        />
        <p style={{ position: 'fixed', bottom: 12, right: 12, margin: 0, fontSize: 'var(--nf-fs-12)', color: 'var(--nf-text2)' }}>
          Passeios reiniciados: {tours} — o produto decide o conteúdo dos tópicos e do tour; o componente garante posição e comportamento.
        </p>
      </div>
    )
  },
}
