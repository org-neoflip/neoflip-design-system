import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Sparkles } from 'lucide-react'
import { NotificationBell } from './notification-bell'
import { OrgSwitcher } from './org-switcher'
import { ProductCard } from './product-card'
import { QuotaMeter } from './ring'
import { productGradients } from '@org-neoflip/brands'

const ORGS = [
  { slug: 'alpha-prod', name: 'Empresa Alpha — Produção', env: 'Produção' },
  { slug: 'alpha-homol', name: 'Empresa Alpha — Homologação', env: 'Homologação' },
]

describe('OrgSwitcher', () => {
  it('mostra a organização atual e abre a lista com as demais', async () => {
    const user = userEvent.setup()
    render(<OrgSwitcher orgs={ORGS} current="alpha-prod" defaultOrg="alpha-prod" onSwitch={() => {}} />)
    expect(screen.queryByText('Empresa Alpha — Homologação')).toBeNull()
    await user.click(screen.getByRole('button', { name: /Trocar de organização/ }))
    expect(screen.getByText('Empresa Alpha — Homologação')).toBeInTheDocument()
    expect(screen.getByText('Suas organizações')).toBeInTheDocument()
  })

  it('trocar chama onSwitch com o slug e fecha; Esc fecha sem trocar', async () => {
    const user = userEvent.setup()
    const sw = vi.fn()
    render(<OrgSwitcher orgs={ORGS} current="alpha-prod" onSwitch={sw} />)
    await user.click(screen.getByRole('button', { name: /Trocar de organização/ }))
    await user.keyboard('{Escape}')
    expect(sw).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: /Trocar de organização/ }))
    await user.click(screen.getByText('Empresa Alpha — Homologação'))
    expect(sw).toHaveBeenCalledWith('alpha-homol')
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('marca organização padrão sem trocar de organização', async () => {
    const user = userEvent.setup()
    const sw = vi.fn()
    const def = vi.fn()
    render(<OrgSwitcher orgs={ORGS} current="alpha-prod" onSwitch={sw} onSetDefault={def} />)
    await user.click(screen.getByRole('button', { name: /Trocar de organização/ }))
    await user.click(screen.getByRole('button', { name: 'Definir como padrão do login: Empresa Alpha — Homologação' }))
    expect(def).toHaveBeenCalledWith('alpha-homol')
    expect(sw).not.toHaveBeenCalled()
  })
})

describe('NotificationBell', () => {
  it('contador reflete as não lidas e o nome do botão avisa', async () => {
    const user = userEvent.setup()
    const items = [
      { key: '1', text: 'Cota de contas acima de 80%', tone: 'warn' as const, unread: true },
      { key: '2', text: 'Fatura paga', tone: 'ok' as const },
    ]
    render(<NotificationBell items={items} />)
    expect(screen.getByRole('button', { name: /Notificações\s*1\s*não lidas/ })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Notificações/ }))
    expect(screen.getByText('Cota de contas acima de 80%')).toBeInTheDocument()
  })

  it('lista vazia explica e não mostra contador', () => {
    render(<NotificationBell items={[]} />)
    expect(screen.getByRole('button', { name: 'Notificações' })).toBeInTheDocument()
    expect(document.querySelector('.nf-bell__count')).toBeNull()
  })
})

describe('ProductCard', () => {
  it('strip é um botão que abre', async () => {
    const user = userEvent.setup()
    const open = vi.fn()
    render(<ProductCard variant="strip" name="FlipOps" icon={<Sparkles />} gradient={productGradients.flipops} onOpen={open} />)
    await user.click(screen.getByRole('button', { name: /FlipOps/ }))
    expect(open).toHaveBeenCalledTimes(1)
  })

  it('tile mostra selo, tagline, preço e ação', () => {
    render(
      <ProductCard name="FlipGuard" icon={<Sparkles />} gradient={productGradients.flipguard}
        tagline="GRC contínuo" price="a partir de R$ 1.900/mês" action={<button>Contratar</button>} />
    )
    expect(screen.getByText('GRC contínuo')).toBeInTheDocument()
    expect(screen.getByText(/1\.900/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Contratar' })).toBeInTheDocument()
  })
})

describe('QuotaMeter com ajuste', () => {
  it('botões +/− chamam onAdjust com o delta e têm nome acessível', async () => {
    const user = userEvent.setup()
    const adjust = vi.fn()
    render(<QuotaMeter label="Contas Cloud" used={8} total={10} unit="contas" onAdjust={adjust} />)
    await user.click(screen.getByRole('button', { name: 'Aumentar Contas Cloud (contas)' }))
    expect(adjust).toHaveBeenCalledWith(1)
    await user.click(screen.getByRole('button', { name: 'Diminuir Contas Cloud (contas)' }))
    expect(adjust).toHaveBeenCalledWith(-1)
  })

  it('sem onAdjust não há stepper', () => {
    render(<QuotaMeter label="Usuários" used={12} total={25} />)
    expect(document.querySelector('.nf-quota__stepper')).toBeNull()
  })
})

describe('item ativo do menu (regra 6 revisada)', () => {
  it('chapado em sidebar-active, sem degrade nem brilho, com barra de destaque', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/sidebar.css', 'utf-8')
    const bloco = css.match(/\.nf-sidebar__link\[aria-current='page'\]\s*\{[^}]*\}/)?.[0] ?? ''
    expect(bloco).toContain('var(--nf-sidebar-active)')
    expect(bloco).not.toContain('gradient')
    expect(bloco).not.toContain('box-shadow')
    expect(css).toContain("aria-current='page']::before") // barra de destaque continua
  })
})
