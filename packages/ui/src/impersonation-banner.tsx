import { Eye, X } from 'lucide-react'
import type { ReactNode } from 'react'

export interface ImpersonationBannerProps {
  /** Nome de quem está sendo visualizado (ex.: "Ana Souza — Empresa Alpha"). */
  target: ReactNode
  /** Encerra a visualização e volta à própria conta. */
  onEnd: () => void
  className?: string
}

/**
 * Faixa fixa de impersonação: enquanto um admin vê a plataforma como outro usuário,
 * a faixa fica sempre visível no topo — nunca se esquece de que está em nome de outra pessoa.
 * Toda ação feita aqui é registrada na auditoria com os dois nomes (responsabilidade do produto).
 */
export function ImpersonationBanner({ target, onEnd, className }: ImpersonationBannerProps) {
  return (
    <div role="alert" className={['nf-imperson', className].filter(Boolean).join(' ')}>
      <Eye size={16} aria-hidden="true" />
      <span className="nf-imperson__text">
        Você está vendo a plataforma como <strong>{target}</strong> — suas ações ficam registradas na auditoria.
      </span>
      <button type="button" className="nf-imperson__end" onClick={onEnd}>
        <X size={14} aria-hidden="true" />
        Encerrar visualização
      </button>
    </div>
  )
}
