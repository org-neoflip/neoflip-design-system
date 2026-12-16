import { useId } from 'react'

export interface DateRange {
  /** ISO yyyy-mm-dd. */
  start: string
  end: string
}

export interface DateRangePreset {
  label: string
  days: number
}

export const DEFAULT_DATE_PRESETS: readonly DateRangePreset[] = [
  { label: '7 dias', days: 7 },
  { label: '30 dias', days: 30 },
  { label: '90 dias', days: 90 },
]

export interface DateRangePickerProps {
  label: string
  value: DateRange
  onChange: (range: DateRange) => void
  presets?: readonly DateRangePreset[]
  id?: string
}

const iso = (d: Date) => d.toISOString().slice(0, 10)

/** Intervalo de datas com atalhos (7/30/90 dias). Campos de data nativos: teclado e leitor de tela garantidos pelo navegador. */
export function DateRangePicker({ label, value, onChange, presets = DEFAULT_DATE_PRESETS, id }: DateRangePickerProps) {
  const uid = useId()
  const startId = `${id ?? `nf-range-${uid}`}-start`
  const endId = `${startId.slice(0, -5)}-end`
  const applyPreset = (days: number) => {
    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - (days - 1))
    onChange({ start: iso(start), end: iso(end) })
  }
  return (
    <fieldset className="nf-range">
      <legend className="nf-range__label">{label}</legend>
      <div className="nf-range__row">
        {presets.map((p) => (
          <button key={p.days} type="button" className="nf-range__preset" onClick={() => applyPreset(p.days)}>
            {p.label}
          </button>
        ))}
      </div>
      <div className="nf-range__row">
        <label className="nf-range__field" htmlFor={startId}>
          <span className="nf-range__flabel">De</span>
          <input id={startId} type="date" className="nf-range__input" value={value.start} max={value.end} onChange={(e) => onChange({ ...value, start: e.target.value })} />
        </label>
        <label className="nf-range__field" htmlFor={endId}>
          <span className="nf-range__flabel">Até</span>
          <input id={endId} type="date" className="nf-range__input" value={value.end} min={value.start} onChange={(e) => onChange({ ...value, end: e.target.value })} />
        </label>
      </div>
    </fieldset>
  )
}
