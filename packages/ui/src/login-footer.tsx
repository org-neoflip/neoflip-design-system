import type { ReactNode } from 'react'

export interface LoginFooterProps {
  /** Marca NeoFlip (imagem ou svg) exibida acima do texto legal. */
  mark?: ReactNode
  /** Texto legal (produto, direitos autorais). */
  children: ReactNode
}

/**
 * Rodapé padrão do cartão de login: marca NeoFlip e texto legal, separado do
 * formulário por uma borda sutil. Use como prop `footer` do LoginScreen:
 * `<LoginScreen footer={<LoginFooter mark={…}>…</LoginFooter>}>`.
 */
export function LoginFooter({ mark, children }: LoginFooterProps) {
  return (
    <footer className="nf-login-footer">
      {mark ? <div className="nf-login-footer__mark">{mark}</div> : null}
      <p className="nf-login-footer__legal">{children}</p>
    </footer>
  )
}
