import { ArrowRight } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

export interface ProductCardProps {
  name: string
  /** Selo em degradê (ícone Lucide). */
  icon: ReactNode
  /** Gradiente do selo — normalmente o da marca do produto (ex.: `linear-gradient(135deg,…)` ou token). */
  gradient: string
  /** Descrição curta (variante tile). */
  tagline?: ReactNode
  /** Selo de status à direita do nome (ex.: Badge "Ativo", "Trial"). */
  badge?: ReactNode
  /** Preço ou chamada comercial (variante tile, ex.: "a partir de R$ 1.900/mês"). */
  price?: ReactNode
  /** Ação principal (ex.: botão "Abrir" / "Contratar"). */
  action?: ReactNode
  /** tile: cartão completo do marketplace. strip: atalho compacto ("continue de onde parou"). */
  variant?: 'tile' | 'strip'
  /** Torna o cartão inteiro clicável (strip: é o comportamento padrão de abrir). */
  onOpen?: () => void
}

/**
 * Cartão de produto do marketplace e atalho "continue de onde parou".
 * O selo em degradê é a assinatura visual do produto — venha do pacote de marcas quando possível.
 */
export function ProductCard({ name, icon, gradient, tagline, badge, price, action, variant = 'tile', onOpen }: ProductCardProps) {
  const style = { '--nf-product-gradient': gradient } as CSSProperties
  const seal = (
    <span className="nf-product__seal" aria-hidden="true">{icon}</span>
  )
  if (variant === 'strip') {
    return (
      <button type="button" className="nf-product nf-product--strip" style={style} onClick={onOpen}>
        {seal}
        <span className="nf-product__name">{name}</span>
        <ArrowRight size={15} aria-hidden="true" className="nf-product__arrow" />
      </button>
    )
  }
  return (
    <article className="nf-product nf-product--tile" style={style} data-clickable={onOpen ? '' : undefined} onClick={onOpen}
      role={onOpen ? 'button' : undefined} tabIndex={onOpen ? 0 : undefined}
      onKeyDown={onOpen ? (e) => { if (e.key === 'Enter') onOpen() } : undefined}>
      <div className="nf-product__bar" aria-hidden="true" />
      <div className="nf-product__head">
        {seal}
        <div className="nf-product__title">
          <span className="nf-product__name">{name}</span>
          {badge}
        </div>
      </div>
      {tagline ? <p className="nf-product__tagline">{tagline}</p> : null}
      <div className="nf-product__foot">
        {price ? <span className="nf-product__price">{price}</span> : <span />}
        {action}
      </div>
    </article>
  )
}
