import type { ReactNode } from 'react'
import { InfoHint, type InfoHintSection } from './info-hint.js'

export type KpiTone = 'accent' | 'ok' | 'warn' | 'err' | 'info' | 'neutral' | 'brand'

export interface KpiProps {
  label: string
  /** O número ou texto de destaque. Já formatado (moeda, %, etc.). */
  value: string
  /** Linha de apoio abaixo do valor (variação, período). O significado vai no texto, nunca só na cor da barra. */
  sub?: ReactNode
  /** Cor da barra lateral: decorativa; o estado deve estar também em `sub`. */
  /** @deprecated Sem efeito visual desde a regra 41: a faixa do KPI é sempre `--nf-primary`.
   *  O significado do indicador vai em `Badge`, texto ou ícone — nunca na cor da moldura.
   *  Mantido por compatibilidade; será removido na próxima major. */
  tone?: KpiTone
  /** Explicação do indicador, aberta por um botão "i". */
  /** Ajuda do indicador: texto livre ou seções estruturadas (padrão NeoFlip). */
  hint?: ReactNode | InfoHintSection[]
  /** Tamanho do valor: lg usa o display 40 (KPI principal da página). */
  size?: 'md' | 'lg'
  /** Momento de destaque: pano gradient-hero e, no tom accent, brilho de assinatura. */
  hero?: boolean
}

/** Indicador-chave: rótulo, valor grande e linha de apoio. Fica no topo da página, antes do detalhe. */
export function Kpi({ label, value, sub, tone = 'accent', hint, size, hero }: KpiProps) {
  return (
    <div className="nf-kpi" data-tone={tone} data-size={size} data-hero={hero ? '' : undefined}>
      <div className="nf-kpi__label">
        <span>{label}</span>
        {hint ? (Array.isArray(hint) ? <InfoHint title={label} sections={hint} /> : <InfoHint title={label}>{hint}</InfoHint>) : null}
      </div>
      <div className="nf-kpi__value">{value}</div>
      <div className="nf-kpi__sub">{sub}</div>
    </div>
  )
}
