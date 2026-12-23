import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link } from './link.js'

describe('Link', () => {
  it('inline é o padrão e sempre navega com href', () => {
    render(<Link href="/docs">Documentação</Link>)
    const a = screen.getByRole('link', { name: 'Documentação' })
    expect(a).toHaveAttribute('href', '/docs')
    expect(a.className).toContain('nf-link--inline')
  })

  it.each(['nav', 'action', 'external', 'subtle'] as const)('variante %s aplica a classe correspondente', (variant) => {
    render(<Link href="/x" variant={variant}>Ir</Link>)
    expect(screen.getByRole('link').className).toContain(`nf-link--${variant}`)
  })

  it('action tem seta decorativa oculta de leitor de tela', () => {
    render(<Link href="/x" variant="action">Ver detalhes</Link>)
    const a = screen.getByRole('link', { name: 'Ver detalhes' })
    expect(a.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('external abre em nova aba com rel seguro e aviso oculto em pt-BR', () => {
    render(<Link href="https://exemplo.com" variant="external">Documentação externa</Link>)
    const a = screen.getByRole('link', { name: 'Documentação externa (abre em nova aba)' })
    expect(a).toHaveAttribute('target', '_blank')
    expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(a).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
  })

  it('aviso de nova aba é configurável por prop', () => {
    render(<Link href="https://exemplo.com" variant="external" newTabLabel="(nova janela)">Blog</Link>)
    expect(screen.getByRole('link', { name: 'Blog (nova janela)' })).toBeInTheDocument()
  })

  it('prop external força comportamento de nova aba em qualquer variante', () => {
    render(<Link href="https://x.com" variant="subtle" external>Perfil</Link>)
    expect(screen.getByRole('link')).toHaveAttribute('target', '_blank')
  })

  it('disabled não tem href, tem aria-disabled e sai da navegação', () => {
    render(<Link href="/x" disabled>Indisponível</Link>)
    const a = screen.queryByRole('link')
    expect(a).toBeNull()
    const span = screen.getByText('Indisponível')
    expect(span).toHaveAttribute('aria-disabled', 'true')
    expect(span).not.toHaveAttribute('href')
  })

  it('composição com roteador via render mescla classe e a11y', () => {
    render(
      <Link variant="nav" render={<a data-router="rr" href="/interno" />}>Menu</Link>,
    )
    const a = screen.getByRole('link', { name: 'Menu' })
    expect(a).toHaveAttribute('data-router', 'rr')
    expect(a).toHaveAttribute('href', '/interno')
    expect(a.className).toContain('nf-link--nav')
  })

  it('external via render carrega target e rel no elemento do roteador', () => {
    render(
      <Link variant="external" render={<a data-router="rr" href="https://exemplo.com" />}>Externo</Link>,
    )
    const a = screen.getByRole('link')
    expect(a).toHaveAttribute('target', '_blank')
    expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })

  it('foco de teclado alcança o link', async () => {
    render(<Link href="/x">Foco</Link>)
    await userEvent.tab()
    expect(screen.getByRole('link')).toHaveFocus()
  })
})
