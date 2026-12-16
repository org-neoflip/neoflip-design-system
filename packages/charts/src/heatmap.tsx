import { useId, useMemo } from 'react'

export interface HeatmapCell {
  /** Categoria da linha (ex.: produto). */
  row: string
  /** Categoria da coluna (ex.: pilar). */
  col: string
  value: number
}

export interface HeatmapProps {
  /** Nome acessível do mapa (obrigatório). */
  label: string
  cells: readonly HeatmapCell[]
  /** Escala: sequencial (magnitude) ou divergente (desvio de um centro). */
  scale?: 'sequential' | 'diverging'
  /** Mostra o valor dentro da célula; a tinta é calculada pelo contraste do degrau nos dois temas. */
  showValues?: boolean
  /** Formata o valor no title, na célula e na tabela. */
  formatValue?: (v: number) => string
  /** Texto quando não há células. */
  emptyText?: string
  /** Célula clicável (drill-down). */
  onCellClick?: (cell: HeatmapCell) => void
  className?: string
}

/**
 * Mapa de calor matricial com a escala sequencial ou divergente dos tokens.
 * A cor nunca é a única pista: cada célula tem title com linha, coluna e valor,
 * e a tabela de leitor de tela lista todas as células.
 */
export function Heatmap({ label, cells, scale = 'sequential', showValues = true, formatValue, emptyText = 'Sem dados.', onCellClick, className }: HeatmapProps) {
  const cap = useId()
  const fv = formatValue ?? ((v: number) => String(v))
  const { rows, cols, max, min } = useMemo(() => {
    const rows = [...new Set(cells.map((c) => c.row))]
    const cols = [...new Set(cells.map((c) => c.col))]
    const vals = cells.map((c) => c.value)
    return { rows, cols, max: Math.max(0, ...vals), min: Math.min(0, ...vals) }
  }, [cells])

  if (!cells.length) return <figure className={['nf-heat', className].filter(Boolean).join(' ')} aria-label={label}><div className="nf-chart__empty">{emptyText}</div></figure>

  /** Degrau da escala (seq-1..5 ou div-neg-2..pos-2); a tinta do texto sai do css por data-step. */
  const step = (c: HeatmapCell): string => {
    if (scale === 'diverging') {
      if (c.value === 0) return 'div-mid'
      const span = c.value > 0 ? max || 1 : Math.abs(min) || 1
      const strong = Math.min(1, Math.abs(c.value) / span) > 0.5 ? 2 : 1
      return `div-${c.value > 0 ? 'pos' : 'neg'}-${strong}`
    }
    const span = max - min || 1
    const n = Math.min(5, Math.max(1, Math.ceil(((c.value - min) / span) * 5)))
    return `seq-${n}`
  }

  const at = (r: string, c: string) => cells.find((x) => x.row === r && x.col === c)

  return (
    <figure className={['nf-heat', className].filter(Boolean).join(' ')} aria-labelledby={cap}>
      <div className="nf-heat__scroll" role="region" aria-label={label} tabIndex={0}>
        <table className="nf-heat__grid" aria-hidden="true">
          <thead>
            <tr>
              <th />
              {cols.map((c) => <th key={c} scope="col" className="nf-heat__colh">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r}>
                <th scope="row" className="nf-heat__rowh">{r}</th>
                {cols.map((c) => {
                  const cell = at(r, c)
                  if (!cell) return <td key={c} className="nf-heat__cell nf-heat__cell--none">—</td>
                  const st = step(cell)
                  const text = fv(cell.value)
                  const inner = (
                    <span className="nf-heat__val" data-step={st} style={{ background: `var(--nf-${st})` }}>
                      {showValues ? text : ' '}
                    </span>
                  )
                  return (
                    <td key={c} className="nf-heat__cell" title={`${r} · ${c}: ${text}`}>
                      {onCellClick ? (
                        <button type="button" className="nf-heat__btn" onClick={() => onCellClick(cell)} aria-label={`${r}, ${c}: ${text}`}>
                          {inner}
                        </button>
                      ) : inner}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption id={cap} className="nf-sr-only">{label}</figcaption>
      <table className="nf-chart__table">
        <caption>{label}</caption>
        <thead><tr><th scope="col">Linha</th><th scope="col">Coluna</th><th scope="col">Valor</th></tr></thead>
        <tbody>
          {cells.map((c, i) => (
            <tr key={i}><th scope="row">{c.row}</th><td>{c.col}</td><td>{fv(c.value)}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
