import { TrendingDown, TrendingUp, Minus } from 'lucide-react'
import type { ReactNode } from 'react'

export interface StatDeltaProps {
  /** Variação em pontos percentuais (ex.: 12.4) ou já formatada. */
  value: number
  /** Bom quando sobe (ex.: receita) ou quando desce (ex.: custo). Padrão: up. */
  goodWhen?: 'up' | 'down'
  /** Texto do período, obrigatório para o significado não depender de cor/ícone: "vs. mês anterior". */
  period: string
  format?: (v: number) => string
}

/** Variação de um indicador: ícone + sinal + texto (nunca só cor). Verde/vermelho seguem `goodWhen`. */
export function StatDelta({ value, goodWhen = 'up', period, format }: StatDeltaProps) {
  const v = format ? format(value) : `${value > 0 ? '+' : ''}${value.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`
  const dir = value === 0 ? 'flat' : value > 0 ? 'up' : 'down'
  const good = dir === 'flat' ? 'neutral' : (dir === 'up') === (goodWhen === 'up') ? 'good' : 'bad'
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus
  return (
    <span className="nf-delta" data-good={good}>
      <Icon size={14} aria-hidden="true" />
      <span className="nf-num">{v}</span>
      <span className="nf-delta__period">{period}</span>
    </span>
  )
}
