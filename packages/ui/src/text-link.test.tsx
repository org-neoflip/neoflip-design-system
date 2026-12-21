import { render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { TextLink } from './text-link'

describe('TextLink', () => {
  it('renderiza <a> com href por padrão', () => {
    render(<TextLink href="/recuperar-senha">Esqueci minha senha</TextLink>)
    const el = screen.getByRole('link', { name: 'Esqueci minha senha' })
    expect(el).toHaveAttribute('href', '/recuperar-senha')
    expect(el).toHaveClass('nf-textlink')
  })

  it('align gera a classe de alinhamento', () => {
    render(<TextLink href="#" align="end">Voltar</TextLink>)
    expect(screen.getByRole('link')).toHaveClass('nf-textlink--end')
  })

  it('renderLink delega a renderização (router)', () => {
    render(
      <TextLink href="/login" renderLink={(p) => <button type="button" className={p.className}>{p.children}</button>}>
        Voltar ao login
      </TextLink>,
    )
    expect(screen.getByRole('button', { name: 'Voltar ao login' })).toHaveClass('nf-textlink')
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
