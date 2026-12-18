import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Home, Users } from 'lucide-react'
import { useState } from 'react'
import { axe } from 'vitest-axe'
import tokens from '../../tokens/tokens.json'
import { ProfileMenu } from './profile-menu'
import { Sidebar, type SidebarGroup } from './sidebar'

const groups: SidebarGroup[] = [
  { key: 'v', label: 'Visão', items: [{ key: 'i', label: 'Início', icon: <Home size={18} aria-hidden="true" />, href: '/', active: true }] },
  { key: 'g', label: 'Gestão', items: [{ key: 'c', label: 'Clientes', icon: <Users size={18} aria-hidden="true" />, href: '/clientes' }] },
]

function Demo({ onSelect }: { onSelect?: () => void }) {
  const [c, setC] = useState(false)
  const g = groups.map((x) => ({ ...x, items: x.items.map((i) => ({ ...i, onSelect })) }))
  return (
    <Sidebar
      groups={g}
      collapsed={c}
      onCollapsedChange={setC}
      brand={<span>NeoFlip Hub</span>}
      footer={<ProfileMenu name="Adriano Dias" subtitle="Administrador" collapsed={c} onSignOut={() => {}} />}
    />
  )
}

describe('Sidebar com submenus', () => {
  const withKids: SidebarGroup[] = [
    {
      key: 'g',
      label: 'Gestão',
      items: [
        {
          key: 'cli',
          label: 'Clientes',
          icon: <Users size={18} aria-hidden="true" />,
          href: '/clientes',
          children: [
            { key: 'p', label: 'Projetos', href: '/clientes/projetos' },
            { key: 'a', label: 'Arquivados', href: '/clientes/arquivados', active: false },
          ],
        },
      ],
    },
  ]
  const mk = (collapsed: boolean, active?: boolean) => (
    <Sidebar
      groups={active ? [{ ...withKids[0], items: [{ ...withKids[0].items[0], children: [{ ...withKids[0].items[0].children![0], active: true }, withKids[0].items[0].children![1]] }] }] : withKids}
      collapsed={collapsed}
      onCollapsedChange={() => {}}
    />
  )

  it('fechado por padrão; a seta com aria-expanded abre e fecha a lista', async () => {
    render(mk(false))
    const b = screen.getByRole('button', { name: 'Expandir Clientes' })
    expect(b).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Projetos' })).toBeNull()
    await userEvent.click(b)
    expect(b).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Projetos' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Recolher Clientes' }))
    expect(screen.queryByRole('link', { name: 'Projetos' })).toBeNull()
  })

  it('o rótulo do pai é link que navega ao primeiro filho (dois alvos independentes)', () => {
    render(mk(false))
    const link = screen.getByRole('link', { name: /Clientes/ })
    expect(link).toHaveAttribute('href', '/clientes/projetos')
    expect(link).not.toHaveAttribute('aria-expanded')
  })

  it('a busca abre todos os grupos durante o filtro', async () => {
    render(
      <Sidebar groups={withKids} collapsed={false} onCollapsedChange={() => {}} searchable />,
    )
    expect(screen.queryByRole('link', { name: 'Projetos' })).toBeNull()
    await userEvent.type(screen.getByRole('searchbox'), 'proj')
    expect(screen.getByRole('link', { name: 'Projetos' })).toBeInTheDocument()
  })

  it('abre sozinho quando um filho está ativo e marca aria-current no filho', () => {
    render(mk(false, true))
    expect(screen.getByRole('button', { name: 'Recolher Clientes' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('aria-current', 'page')
  })

  it('recolhida: vira link para o primeiro submenu, só com ícone e nome acessível', () => {
    render(mk(true))
    const l = screen.getByRole('link', { name: 'Clientes' })
    expect(l).toHaveAttribute('href', '/clientes/projetos')
    expect(screen.queryByRole('button', { name: /Clientes/ })).toBeNull()
  })

  it('sem violações de acessibilidade (axe) com submenu aberto', async () => {
    const { container } = render(mk(false, true))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Sidebar', () => {
  it('landmark de navegação, grupos e item ativo com aria-current', () => {
    render(<Demo />)
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getAllByRole('list')).toHaveLength(2)
    expect(within(nav).getByRole('link', { name: 'Início' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Clientes' })).not.toHaveAttribute('aria-current')
  })

  it('recolher: botão com aria-expanded, itens só com ícone mas com nome acessível e title', async () => {
    render(<Demo />)
    const t = screen.getByRole('button', { name: 'Recolher menu' })
    expect(t).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(t)
    expect(screen.getByRole('button', { name: 'Expandir menu' })).toHaveAttribute('aria-expanded', 'false')
    const link = screen.getByRole('link', { name: 'Clientes' })
    expect(link).toHaveAttribute('title', 'Clientes')
    expect(link.closest('aside')).toHaveAttribute('data-collapsed')
  })

  it('onSelect permite navegação sem recarregar', async () => {
    const fn = vi.fn()
    render(<Demo onSelect={fn} />)
    await userEvent.click(screen.getByRole('link', { name: 'Clientes' }))
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('teclado: Tab percorre botão de recolher, links e perfil', async () => {
    render(<Demo />)
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Recolher menu' })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByRole('link', { name: 'Início' })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByRole('link', { name: 'Clientes' })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: /Adriano Dias/ })).toHaveFocus()
  })

  it('sem violações de acessibilidade (axe), aberta e recolhida', async () => {
    const { container } = render(<Demo />)
    expect(await axe(container)).toHaveNoViolations()
    await userEvent.click(screen.getByRole('button', { name: 'Recolher menu' }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

type Tok = Record<string, { $value: string }>
const lum = (hex: string) => {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe.each(['light', 'dark'] as const)('contraste da Sidebar, tema %s (WCAG 2.2 AA)', (mode) => {
  const c = (tokens.color as Record<string, Tok>)[mode]
  const v = (k: string) => c[k].$value
  it('item e rótulo de grupo: sidebar-text sobre sidebar-bg >= 4,5:1', () => {
    expect(ratio(v('sidebar-text'), v('sidebar-bg'))).toBeGreaterThanOrEqual(4.5)
  })
  it('item ativo e hover: texto sobre sidebar-active >= 4,5:1', () => {
    expect(ratio(v('sidebar-active-text'), v('sidebar-active'))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(v('sidebar-text'), v('sidebar-active'))).toBeGreaterThanOrEqual(4.5)
  })
  it('barra do item ativo (accent) >= 3:1 sobre sidebar-active; foco >= 3:1 sobre sidebar-bg', () => {
    expect(ratio(v('accent'), v('sidebar-active'))).toBeGreaterThanOrEqual(3)
    expect(ratio(v('focus'), v('sidebar-bg'))).toBeGreaterThanOrEqual(3)
  })
})
