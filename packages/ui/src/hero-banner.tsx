import type { ReactNode } from 'react'

export interface HeroBannerPill {
  key: string
  label: string
  active?: boolean
  onSelect?: () => void
}

export interface HeroBannerProps {
  /** Saudação/manchete (ex.: "Bem-vinda ao NeoFlip ONE, Ana 👋"). */
  title: ReactNode
  /** Linha de apoio (ex.: "Conta 2 de 3 produtos ativos · renovação em Dez/2026"). */
  sub?: ReactNode
  /** Ação à direita (normalmente um Button secondary claro). */
  action?: ReactNode
  /** Busca embutida na barra — o valor e a ação são do produto. */
  search?: { value: string; onChange: (value: string) => void; placeholder: string; label?: string }
  /** Pílulas de filtro sob a busca. */
  pills?: HeroBannerPill[]
  children?: ReactNode
}

/**
 * Faixa de destaque da página inicial: gradiente escuro de marca com brilho verde-água,
 * saudação em display, busca grande e pílulas de filtro. Sempre escura (nos dois temas) —
 * é o momento de marca da página; o conteúdo claro vem depois dela.
 */
export function HeroBanner({ title, sub, action, search, pills, children }: HeroBannerProps) {
  return (
    <section className="nf-hero-banner">
      <i className="nf-hero-banner__glow" aria-hidden="true" />
      <div className="nf-hero-banner__top">
        <div className="nf-hero-banner__text">
          <h2 className="nf-hero-banner__title">{title}</h2>
          {sub ? <p className="nf-hero-banner__sub">{sub}</p> : null}
        </div>
        {action ? <div className="nf-hero-banner__action">{action}</div> : null}
      </div>
      {search ? (
        <div className="nf-hero-banner__controls">
          <input
            className="nf-hero-banner__search"
            type="search"
            aria-label={search.label ?? search.placeholder}
            placeholder={search.placeholder}
            value={search.value}
            onChange={(e) => search.onChange(e.target.value)}
          />
          {pills?.map((pill) => (
            <button
              key={pill.key}
              type="button"
              className="nf-hero-banner__pill"
              data-active={pill.active || undefined}
              aria-pressed={pill.active}
              onClick={pill.onSelect}
            >
              {pill.label}
            </button>
          ))}
        </div>
      ) : null}
      {children}
    </section>
  )
}
