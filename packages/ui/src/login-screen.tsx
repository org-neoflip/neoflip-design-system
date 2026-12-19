import type { ReactNode } from 'react'

export interface LoginScreenProps {
  /** Logo/marca no topo do painel (imagem ou svg). O tamanho é fixo pelo DS — não declare altura/largura; para logos fora de proporção use SVG com viewBox correto. */
  logo?: ReactNode
  /** Manchete do painel de marca (ex.: "Todo o ecossistema NeoFlip no NeoFlip ONE."). */
  headline: ReactNode
  /** Trecho da manchete com degradê de texto (opcional; use para a assinatura de marca). */
  headlineAccent?: ReactNode
  /** Texto de apoio sob a manchete. */
  sub?: ReactNode
  /** Provas/bullets no rodapé do painel (ex.: "SSO unificado"). */
  bullets?: string[]
  /** Cartão de vitrine flutuante (ex.: KPI com sparkline) — momento de marca, opcional. */
  showcase?: ReactNode
  /** O formulário de autenticação do produto (campos, botões, links). */
  children: ReactNode
  /** Rodapé do cartão de login (ex.: <LoginFooter /> com marca NeoFlip e texto legal). */
  footer?: ReactNode
  /** Rótulo acessível do painel de marca. */
  brandLabel?: string
}

/**
 * Tela de login em duas colunas: painel de marca escuro animado à esquerda, formulário à direita.
 * Padrão visual do wireframe NeoFlip ONE, em tokens. A lógica de autenticação é do produto —
 * este componente é só a composição. Abaixo de 900 px o painel de marca vira um topo compacto.
 */
export function LoginScreen({ logo, headline, headlineAccent, sub, bullets, showcase, children, footer, brandLabel = 'Apresentação da marca' }: LoginScreenProps) {
  return (
    <div className="nf-login">
      <aside className="nf-login__brand" aria-label={brandLabel}>
        <i className="nf-login__blob nf-login__blob--violet" aria-hidden="true" />
        <i className="nf-login__blob nf-login__blob--teal" aria-hidden="true" />
        {logo ? <div className="nf-login__logo">{logo}</div> : null}
        <h2 className="nf-login__headline">
          {headline}
          {headlineAccent ? <> <span className="nf-login__accent">{headlineAccent}</span></> : null}
        </h2>
        {sub ? <p className="nf-login__sub">{sub}</p> : null}
        {showcase ? <div className="nf-login__showcase">{showcase}</div> : null}
        {bullets?.length ? (
          <ul className="nf-login__bullets">
            {bullets.map((b) => (
              <li key={b}><span className="nf-login__bullet-mark" aria-hidden="true">✦</span> {b}</li>
            ))}
          </ul>
        ) : null}
      </aside>
      <main className="nf-login__main">
        <div className="nf-login__card">
          {children}
          {footer}
        </div>
      </main>
    </div>
  )
}
