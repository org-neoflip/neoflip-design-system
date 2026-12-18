import type { ComponentProps, ReactNode } from 'react'

export interface CardProps extends Omit<ComponentProps<'section'>, 'title'> {
  /** Título do cartão (vira um h2 por padrão; use `headingLevel` para ajustar a hierarquia da página). */
  title?: ReactNode
  headingLevel?: 2 | 3 | 4
  /** Ação à direita do título (botão, busca, filtro). */
  action?: ReactNode
  /** Rodapé opcional. */
  footer?: ReactNode
  /** Sem padding interno no corpo. **Não usar em tabelas** — a anatomia canônica (regra 40) mantém a tabela dentro do padding normal do cartão, com as linhas recuadas; flush fica só para mídia e conteúdo genuinamente ponta a ponta. */
  flush?: boolean
  /** Faixa de cor no topo — azul único do sistema em todos os cartões (regra de identidade). Decorativa — o nome vai no título. */
  band?: 'brand' | 'action' | 'primary' | 'accent'
  /** Cartão selecionado: marcado por fundo tingido (regra 17 — seleção por fundo, nunca por cor de borda). */
  selected?: boolean
  children?: ReactNode
}

/**
 * Superfície com título, ação e rodapé opcionais. O título já estrutura a página como cabeçalho;
 * o cartão NÃO vira marco (landmark) por padrão — uma página com muitos cartões nomeados fica mais
 * ruidosa para leitor de tela, não mais navegável. Para promover um cartão a região nomeada
 * (área importante da página), passe `aria-label` ou `aria-labelledby` explicitamente — e garanta
 * que o nome seja único na página (axe landmark-unique).
 */
export function Card({ title, headingLevel = 2, action, footer, flush, band, selected, className, children, ...rest }: CardProps) {
  const H = `h${headingLevel}` as 'h2'
  const hasHead = title || action
  return (
    <section {...rest} data-band={band} data-selected={selected ? '' : undefined} className={['nf-card', className].filter(Boolean).join(' ')}>
      {band ? <span className="nf-card__band" aria-hidden="true" /> : null}
      {hasHead ? (
        <header className="nf-card__head">
          {title ? <H className="nf-card__title">{title}</H> : <span />}
          {action ? <div className="nf-card__action">{action}</div> : null}
        </header>
      ) : null}
      <div className="nf-card__body" data-flush={flush ? '' : undefined}>
        {children}
      </div>
      {footer ? <footer className="nf-card__foot">{footer}</footer> : null}
    </section>
  )
}
