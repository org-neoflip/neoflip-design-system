import { Search } from 'lucide-react'
import type { ReactNode } from 'react'

export interface TopbarProps {
  /**
   * Abre a busca universal do sistema (a paleta de comandos, Ctrl+K).
   * Sem handler, o campo de busca não aparece — a topbar fica só com as ações.
   */
  onSearch?: () => void
  searchPlaceholder?: string
  /** Conteúdo à esquerda do campo de busca (ex.: botão de menu mobile, seletor de produto). */
  leading?: ReactNode
  /** Ações à direita da barra (tema, notificações, perfil…). */
  children?: ReactNode
}

/**
 * Barra superior do shell: campo de busca universal à esquerda e ações à direita.
 * Não recebe título de página — o título mora no PageHeader do conteúdo (regra:
 * headline antes do detalhe; a topbar não repete o h1).
 */
export function Topbar({ onSearch, searchPlaceholder = 'Buscar…', leading, children }: TopbarProps) {
  return (
    <header className="nf-topbar">
      {leading}
      {onSearch ? (
        <button type="button" className="nf-topbar__search" onClick={onSearch} aria-label={searchPlaceholder}>
          <Search size={15} aria-hidden="true" />
          <span className="nf-topbar__search-label">{searchPlaceholder}</span>
          <kbd className="nf-topbar__kbd" aria-hidden="true">Ctrl K</kbd>
        </button>
      ) : <span className="nf-topbar__spacer" />}
      {children ? <div className="nf-topbar__actions">{children}</div> : null}
    </header>
  )
}
