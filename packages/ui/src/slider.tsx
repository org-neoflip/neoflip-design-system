import { Slider as BaseSlider } from '@base-ui/react/slider'
import type { ReactNode } from 'react'

export interface SliderProps {
  /** Nome do controle ("Crescimento do consumo"). Obrigatório: é o nome acessível. */
  label: string
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Texto do valor atual, em destaque (padrão: o número). Ex.: `(v) => `+${v}%``. */
  formatValue?: (value: number) => string
  /** Resultado ou estado ao lado do valor (ex.: "dentro da cota"). Estado vai em texto, não só em cor. */
  status?: ReactNode
  /** Cor do estado: decorativa. */
  statusTone?: 'ok' | 'warn' | 'err' | 'neutral'
  className?: string
}

/** Controle deslizante para simular ou ajustar um valor numérico (teclado: setas, Home/End, PageUp/PageDown). */
export function Slider({ label, value, onValueChange, min = 0, max = 100, step = 1, formatValue = String, status, statusTone = 'neutral', className }: SliderProps) {
  return (
    <BaseSlider.Root value={value} min={min} max={max} step={step} onValueChange={(v) => onValueChange(Array.isArray(v) ? v[0] : (v as number))}
      className={['nf-slider', className].filter(Boolean).join(' ')}>
      <BaseSlider.Control className="nf-slider__control">
        <BaseSlider.Track className="nf-slider__track">
          <BaseSlider.Indicator className="nf-slider__fill" />
          <BaseSlider.Thumb className="nf-slider__thumb" getAriaLabel={() => label} getAriaValueText={(_f, v) => formatValue(v)} />
        </BaseSlider.Track>
      </BaseSlider.Control>
      <div className="nf-slider__foot">
        <span className="nf-slider__value nf-num">{formatValue(value)}</span>
        {status ? <span className="nf-slider__status" data-tone={statusTone}>{status}</span> : null}
      </div>
    </BaseSlider.Root>
  )
}
