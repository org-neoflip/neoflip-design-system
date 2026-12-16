import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Home } from 'lucide-react'
import { useState } from 'react'
import { Sidebar, SidebarMenuButton, type SidebarGroup } from './sidebar'

const groups: SidebarGroup[] = [
  { key: 'v', label: 'Visão', items: [{ key: 'i', label: 'Início', icon: <Home size={18} aria-hidden="true" />, href: '/', active: true }] },
]

function Demo({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false)
  const g = groups.map((x) => ({
    ...x,
    items: x.items.map((i) => ({
      ...i,
      onSelect: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        onNavigate?.()
      },
    })),
  }))
  return (
    <>
      <SidebarMenuButton onOpen={() => setOpen(true)} />
      <Sidebar groups={g} collapsed={false} onCollapsedChange={() => {}} mobileOpen={open} onMobileOpenChange={setOpen} />
    </>
  )
}

describe('Sidebar em modo gaveta (mobile)', () => {
  it('scrim e data-mobile-open só existem com a gaveta aberta', async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    expect(container.querySelector('.nf-sidebar__scrim')).toBeNull()
    expect(container.querySelector('[data-mobile-open]')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    expect(container.querySelector('.nf-sidebar__scrim')).not.toBeNull()
    expect(container.querySelector('[data-mobile-open]')).not.toBeNull()
  })

  it('Esc fecha a gaveta', async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.keyboard('{Escape}')
    expect(container.querySelector('[data-mobile-open]')).toBeNull()
  })

  it('clique no véu fecha a gaveta', async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.click(container.querySelector('.nf-sidebar__scrim')!)
    expect(container.querySelector('[data-mobile-open]')).toBeNull()
  })

  it('navegar por um item fecha a gaveta', async () => {
    const user = userEvent.setup()
    const navigate = vi.fn()
    const { container } = render(<Demo onNavigate={navigate} />)
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.click(screen.getByRole('link', { name: 'Início' }))
    expect(navigate).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-mobile-open]')).toBeNull()
  })

  it('o foco entra na gaveta ao abrir', async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const focused = document.activeElement as HTMLElement
    expect(focused.closest('.nf-sidebar')).not.toBeNull()
  })

  it('sem mobileOpen, nada muda (comportamento desktop)', () => {
    const { container } = render(<Sidebar groups={groups} collapsed={false} onCollapsedChange={() => {}} />)
    expect(container.querySelector('.nf-sidebar__scrim')).toBeNull()
    expect(container.querySelector('[data-mobile-open]')).toBeNull()
  })
})
