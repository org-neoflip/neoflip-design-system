import type { ReactNode } from 'react'

export interface SettingsRowProps {
  /** Nome da configuração (ex.: "Autenticação em dois fatores"). */
  title: ReactNode
  /** O que ela faz e a consequência de ligar/desligar — linguagem de usuário final. */
  description?: ReactNode
  /** O controle: Switch, Button, Badge… */
  children?: ReactNode
  className?: string
}

/**
 * Linha de configuração: título e explicação à esquerda, controle à direita.
 * Espinha dorsal das telas de perfil e configurações — agrupe várias em um Card.
 */
export function SettingsRow({ title, description, children, className }: SettingsRowProps) {
  return (
    <div className={['nf-setrow', className].filter(Boolean).join(' ')}>
      <div className="nf-setrow__text">
        <span className="nf-setrow__title">{title}</span>
        {description ? <span className="nf-setrow__desc">{description}</span> : null}
      </div>
      {children ? <div className="nf-setrow__action">{children}</div> : null}
    </div>
  )
}
