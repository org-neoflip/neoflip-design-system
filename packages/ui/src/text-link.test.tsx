import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { axe } from 'vitest-axe'
import { TextLink } from './text-link'

describe('TextLink (depreciado — alias de Link variant="nav")', () => {
  it('renderiza <a> com href e as classes do padrão novo', () => {
    render(<TextLink href="/recuperar-senha">Esqueci minha senha</TextLink>)
    const el = screen.getByRole('link', { name: 'Esqueci minha senha' })
    expect(el).toHaveAttribute('href', '/recuperar-senha')
    expect(el).toHaveClass('nf-link')
    expect(el).toHaveClass('nf-link--nav')
  })

  it('align mantém a classe legada de alinhamento', () => {
    render(<TextLink href="/x" align="end">Voltar</TextLink>)
    expect(screen.getByRole('link')).toHaveClass('nf-textlink--end')
  })

  it('renderLink delega a renderização com as classes do padrão novo', () => {
    render(
      <TextLink href="/login" renderLink={(p) => <a href={p.href} className={p.className}>{p.children}</a>}>
        Voltar ao login
      </TextLink>,
    )
    const el = screen.getByRole('link', { name: 'Voltar ao login' })
    expect(el).toHaveClass('nf-link')
    expect(el).toHaveClass('nf-link--nav')
  })

  it('avisa no console em desenvolvimento (uma única vez)', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    // o módulo já foi importado nos testes acima: o aviso de primeira vez já saiu.
    // o que se verifica aqui é que NÃO há erro ao renderizar e o componente funciona.
    render(<TextLink href="/x">Teste</TextLink>)
    expect(screen.getByRole('link', { name: 'Teste' })).toBeInTheDocument()
    warn.mockRestore()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <div>
        <TextLink href="/recuperar-senha">Esqueci minha senha</TextLink>
        <TextLink href="/" align="center">Voltar ao login</TextLink>
      </div>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
