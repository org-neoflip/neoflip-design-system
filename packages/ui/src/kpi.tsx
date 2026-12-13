import type { ReactNode } from 'react'
import { InfoHint } from './info-hint.js'

export type KpiTone = 'accent' | 'ok' | 'warn' | 'err' | 'info' | 'neutral'

export interface KpiProps {
  label: string
  /** O número ou texto de destaque. Já formatado (moeda, %, etc.). */
  value: string
  /** Linha de apoio abaixo do valor (variação, período). O significado vai no texto, nunca só na cor da barra. */
  sub?: ReactNode
  /** Cor da barra lateral: decorativa; o estado deve estar também em `sub`. */
  tone?: KpiTone
  /** Explicação do indicador, aberta por um botão "i". */
  hint?: ReactNode
}

/** Indicador-chave: rótulo, valor grande e linha de apoio. Fica no topo da página, antes do detalhe. */
export function Kpi({ label, value, sub, tone = 'accent', hint }: KpiProps) {
  return (
    <div className="nf-kpi" data-tone={tone}>
      <div className="nf-kpi__label">
        <span>{label}</span>
        {hint ? <InfoHint title={label}>{hint}</InfoHint> : null}
      </div>
      <div className="nf-kpi__value">{value}</div>
      <div className="nf-kpi__sub">{sub}</div>
    </div>
  )
}
