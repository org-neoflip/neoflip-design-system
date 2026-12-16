import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Rocket } from 'lucide-react'
import { useState } from 'react'
import { HeroBanner } from './hero-banner'
import { LoginScreen } from './login-screen'
import { WelcomeDialog } from './welcome-dialog'

describe('LoginScreen', () => {
  it('renderiza painel de marca com manchete, bullets e formulário', () => {
    render(
      <LoginScreen headline="Todo o ecossistema" headlineAccent="NeoFlip ONE." bullets={['SSO unificado', 'LGPD by design']} sub="Plataforma única">
        <input aria-label="E-mail" />
      </LoginScreen>
    )
    expect(screen.getByText('Todo o ecossistema')).toBeInTheDocument()
    expect(screen.getByText('NeoFlip ONE.')).toBeInTheDocument()
    expect(screen.getByText('SSO unificado')).toBeInTheDocument()
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument()
  })

  it('vitrine e logo são opcionais', () => {
    render(<LoginScreen headline="Oi"><span>form</span></LoginScreen>)
    expect(document.querySelector('.nf-login__showcase')).toBeNull()
    expect(document.querySelector('.nf-login__logo')).toBeNull()
  })
})

describe('WelcomeDialog', () => {
  const steps = [
    { icon: <Rocket />, title: 'Passo um', body: 'Primeiro.' },
    { icon: <Rocket />, title: 'Passo dois', body: 'Segundo.' },
  ]

  it('não renderiza fechado', () => {
    render(<WelcomeDialog open={false} steps={steps} onClose={() => {}} />)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('avança com Próximo e conclui no último passo com o rótulo de done', async () => {
    const user = userEvent.setup()
    const close = vi.fn()
    render(<WelcomeDialog open steps={steps} onClose={close} />)
    expect(screen.getByText('Passo um')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(screen.getByText('Passo dois')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Começar' }))
    expect(close).toHaveBeenCalledTimes(1)
  })

  it('Pular fecha no primeiro passo', async () => {
    const user = userEvent.setup()
    const close = vi.fn()
    render(<WelcomeDialog open steps={steps} onClose={close} />)
    await user.click(screen.getByRole('button', { name: 'Pular' }))
    expect(close).toHaveBeenCalledTimes(1)
  })

  it('setas navegam e Esc fecha', async () => {
    const user = userEvent.setup()
    const close = vi.fn()
    render(<WelcomeDialog open steps={steps} onClose={close} />)
    await user.keyboard('{ArrowRight}')
    expect(screen.getByText('Passo dois')).toBeInTheDocument()
    await user.keyboard('{ArrowLeft}')
    expect(screen.getByText('Passo um')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(close).toHaveBeenCalled()
  })

  it('volta ao primeiro passo ao reabrir', async () => {
    const user = userEvent.setup()
    function Demo() {
      const [open, setOpen] = useState(true)
      return (
        <>
          <button onClick={() => setOpen(true)}>abrir</button>
          <WelcomeDialog open={open} steps={steps} onClose={() => setOpen(false)} />
        </>
      )
    }
    render(<Demo />)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    await user.click(screen.getByRole('button', { name: 'Começar' }))
    await user.click(screen.getByRole('button', { name: 'abrir' }))
    expect(screen.getByText('Passo um')).toBeInTheDocument()
  })
})

describe('HeroBanner', () => {
  it('renderiza saudação, busca controlada e pílulas com aria-pressed', async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const select = vi.fn()
    render(
      <HeroBanner
        title="Bem-vinda, Ana"
        sub="2 de 3 produtos"
        search={{ value: '', onChange: change, placeholder: 'Buscar no marketplace…' }}
        pills={[{ key: 't', label: 'Todos', active: true, onSelect: select }, { key: 'm', label: 'Marketplace', onSelect: select }]}
      />
    )
    expect(screen.getByText('Bem-vinda, Ana')).toBeInTheDocument()
    const busca = screen.getByRole('searchbox')
    await user.type(busca, 'risco')
    expect(change).toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Marketplace' }))
    expect(select).toHaveBeenCalledTimes(1)
  })

  it('busca e pílulas são opcionais', () => {
    render(<HeroBanner title="Só a faixa" />)
    expect(screen.queryByRole('searchbox')).toBeNull()
  })
})
