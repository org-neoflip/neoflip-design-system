import type { ReactNode } from 'react'

export interface TextLinkRenderProps {
  href: string
  className: string
  children: ReactNode
}

export interface TextLinkProps {
  children?: ReactNode
  /** Destino do link — vira `href` no `<a>` padrão. */
  href?: string
  /** Render customizado do link; padrão é `<a href>`. Passe aqui o `Link` do router. */
  renderLink?: (props: TextLinkRenderProps) => ReactNode
  /** Alinhamento dentro de formulário em coluna (flex): `start`, `center` ou `end`. */
  align?: 'start' | 'center' | 'end'
  className?: string
}

/**
 * Link de texto para ações utilitárias — "Esqueci minha senha", "Voltar ao login",
 * "Não tem conta? Cadastre-se". Sem sublinhado em repouso, sublinha no hover,
 * foco visível e cor de texto acessível. Nunca botão: é navegação, não ação.
 */
export function TextLink({ children, href = '#', renderLink, align, className }: TextLinkProps) {
  const cls = ['nf-textlink', align ? `nf-textlink--${align}` : null, className].filter(Boolean).join(' ')
  if (renderLink) return <>{renderLink({ href, className: cls, children })}</>
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  )
}
