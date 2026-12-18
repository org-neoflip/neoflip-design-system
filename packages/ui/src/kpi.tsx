import type { ReactNode } from 'react'
import { InfoHint, type InfoHintSection } from './info-hint.js'

export interface KpiProps {
  label: string
  /** O número ou texto de destaque. Já formatado (moeda, %, etc.). */
  value: string
  /** Linha de apoio abaixo do valor (variação, período). O significado vai no texto, nunca na moldura. */
  sub?: ReactNode
  /** Ajuda do indicador: texto livre ou seções estruturadas (padrão NeoFlip). */
  hint?: ReactNode | InfoHintSection[]
  /** Tamanho do valor: lg usa o display 40 (KPI principal da página). */
  size?: 'md' | 'lg'
}

/** Indicador-chave: rótulo, valor grande e linha de apoio. Fica no topo da página, antes do detalhe.
 *  Superfície neutra com faixa superior em azul único (regra 41): sem tons, sem lavagens —
 *  o significado do indicador vai em Badge, texto ou ícone dentro do cartão. */
export function Kpi({ label, value, sub, hint, size }: KpiProps) {
  return (
    <div className="nf-kpi" data-size={size}>
      <div className="nf-kpi__label">
        <span>{label}</span>
        {hint ? (Array.isArray(hint) ? <InfoHint title={label} sections={hint} /> : <InfoHint title={label}>{hint}</InfoHint>) : null}
      </div>
      <div className="nf-kpi__value">{value}</div>
      <div className="nf-kpi__sub">{sub}</div>
    </div>
  )
}
