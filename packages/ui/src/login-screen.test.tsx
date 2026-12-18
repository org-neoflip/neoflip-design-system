import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { LoginFooter } from './login-footer'
import { LoginScreen } from './login-screen'

describe('LoginScreen', () => {
  it('renderiza o rodapé dentro do cartão, após o formulário', () => {
    const { container } = render(
      <LoginScreen headline="Painel" footer={<LoginFooter mark={<img src="/neoflip.png" alt="NeoFlip" />}>Produto X © 2026</LoginFooter>}>
        <form aria-label="Acesso"><button type="submit">Entrar</button></form>
      </LoginScreen>,
    )
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveTextContent('Produto X © 2026')
    expect(screen.getByAltText('NeoFlip')).toBeInTheDocument()
    const card = container.querySelector('.nf-login__card')
    expect(card?.lastElementChild).toBe(footer)
  })

  it('funciona sem footer (prop opcional)', () => {
    render(
      <LoginScreen headline="Painel">
        <p>Conteúdo</p>
      </LoginScreen>,
    )
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
  })
})

describe('LoginFooter', () => {
  it('renderiza marca e texto legal sem marca quando mark é omitido', () => {
    render(<LoginFooter>FlipMine é um produto NeoFlip.</LoginFooter>)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('FlipMine é um produto NeoFlip.')
    expect(document.querySelector('.nf-login-footer__mark')).toBeNull()
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <LoginScreen headline="Painel" footer={<LoginFooter mark={<span>NF</span>}>© 2026 NeoFlip</LoginFooter>}>
        <p>Conteúdo</p>
      </LoginScreen>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
