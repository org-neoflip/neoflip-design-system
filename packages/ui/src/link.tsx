import { cloneElement, isValidElement } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import type { ComponentProps, ReactElement, ReactNode } from 'react'

export type LinkVariant = 'inline' | 'nav' | 'action' | 'external' | 'subtle'

export interface LinkProps extends Omit<ComponentProps<'a'>, 'children'> {
  /** inline (padrão) para texto corrido; nav para menus/listas; action para chamadas com seta; external para destinos fora do produto; subtle para tabelas densas. */
  variant?: LinkVariant
  /** Abre em nova aba com target/rel, ícone externo e aviso para leitor de tela. Implícito na variante external. */
  external?: boolean
  /** Link indisponível: sem href, aria-disabled, fora da ordem de tabulação, sem hover. */
  disabled?: boolean
  /** Ícone customizado à direita (padrão: seta na variante action, ícone externo na external). `null` desliga o ícone. */
  icon?: ReactNode
  /** Texto do aviso de nova aba para leitor de tela. Padrão: "(abre em nova aba)". */
  newTabLabel?: string
  /** Composição com roteador no estilo Base UI: render={<RouterLink to="/x" />}.
      As props de acessibilidade e a classe do Link são mescladas no elemento. */
  render?: ReactElement
  children?: ReactNode
}

/**
 * Link do design system NeoFlip — navegação, nunca ação (ação é Button).
 * Não existe estilo de visitado. Em texto corrido use sempre a variante inline,
 * que é sublinhada em repouso e não depende só de cor.
 */
export function Link({
  variant = 'inline',
  external,
  disabled,
  icon,
  newTabLabel = '(abre em nova aba)',
  render,
  className,
  children,
  ...rest
}: LinkProps) {
  const isExternal = external ?? variant === 'external'
  const cls = ['nf-link', `nf-link--${variant}`, className].filter(Boolean).join(' ')

  const trailing =
    icon !== undefined
      ? icon
      : variant === 'action' ? (
          <ArrowRight size={14} className="nf-link__icon" aria-hidden="true" />
        ) : isExternal ? (
          <ExternalLink size={14} aria-hidden="true" />
        ) : null

  const content = (
    <>
      {children}
      {isExternal ? ' ' : null}
      {trailing}
      {isExternal ? <span className="nf-sr-only">{newTabLabel}</span> : null}
    </>
  )

  const a11y = {
    'aria-disabled': disabled ? ('true' as const) : undefined,
    ...(isExternal && !disabled ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  }

  if (render && isValidElement(render)) {
    const renderProps = render.props as { className?: string; children?: ReactNode }
    return cloneElement(render, {
      ...rest,
      ...a11y,
      className: [cls, renderProps.className].filter(Boolean).join(' '),
      children: content,
    } as Record<string, unknown>)
  }

  return (
    <a {...rest} {...a11y} href={disabled ? undefined : rest.href} className={cls}>
      {content}
    </a>
  )
}
