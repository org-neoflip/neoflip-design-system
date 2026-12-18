import { useEffect, useId, useMemo, useState, type ReactNode } from 'react'

/** prefers-reduced-motion: desliga a animacao de entrada dos graficos. */
export function useReducedMotion() {
  const [r, setR] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const on = () => setR(mq.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return r
}
import {
  Area, AreaChart as RAreaChart, Bar, BarChart as RBarChart, CartesianGrid, Cell, ComposedChart as RComposedChart, Line, LineChart as RLineChart,
  LabelList, Pie, PieChart as RPieChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

export interface ChartSeries {
  /** Chave do valor em cada linha de `data`. */
  key: string
  /** Nome mostrado na legenda, no tooltip e na tabela de leitor de tela. */
  label: string
  /** Cor (use tokens, ex.: `var(--nf-ok)`). Padrão: `--nf-chart-N` na ordem das séries. */
  color?: string
}

export type ChartHeight = 'sm' | 'md' | 'lg' | 'xl'
const HEIGHT_UNITS: Record<ChartHeight, number> = { sm: 3.5, md: 5, lg: 7, xl: 11 }

export interface ChartBaseProps {
  /** Nome acessível do gráfico (obrigatório): vira a legenda da tabela de leitor de tela. */
  label: string
  data: Record<string, unknown>[]
  /** Chave do eixo das categorias (ou das datas). */
  xKey: string
  series: ChartSeries[]
  /** Título da coluna das categorias na tabela de leitor de tela (padrão: a própria chave). */
  xLabel?: string
  /** 'sm' ≈ 168, 'md' ≈ 240, 'lg' ≈ 336, 'xl' ≈ 528 de altura. Padrão 'md'. */
  height?: ChartHeight
  /** Formata números no eixo, no tooltip, nos rótulos e na tabela. */
  formatValue?: (value: number) => string
  /** Formata as categorias (ex.: datas) no eixo e no tooltip. */
  formatX?: (value: string | number) => string
  /** Mostrar a legenda. Padrão: só com mais de uma série. */
  legend?: boolean
  /** Texto quando `data` vem vazio. */
  emptyText?: string
  className?: string
  /** Linhas de meta/referência e faixas de destaque sobre o gráfico. */
  annotations?: readonly ChartAnnotation[]
}

export const color = (s: ChartSeries, i: number) => s.color ?? `var(--nf-chart-${(i % 10) + 1})`
export const asNum = (v: unknown) => (typeof v === 'number' ? v : Number(v))
/** Texto de um valor: ausente vira travessão e intervalo vira "a – b". */
export const asText = (v: unknown, fv: (n: number) => string): string => {
  if (v === null || v === undefined || v === '') return '—'
  return Array.isArray(v) ? `${fv(asNum(v[0]))} – ${fv(asNum(v[1]))}` : fv(asNum(v))
}

export function Tip({ active, payload, label, formatValue, formatX }: any) {
  if (!active || !payload?.length) return null
  const fv = formatValue ?? ((v: number) => String(v))
  return (
    <div className="nf-chart__tip">
      <p className="nf-chart__tip-title">{formatX ? formatX(label) : String(label)}</p>
      {payload.map((p: any) => (
        <div className="nf-chart__tip-row" key={p.dataKey}>
          <span className="nf-chart__swatch" style={{ background: p.color ?? p.fill ?? p.stroke }} aria-hidden="true" />
          <span>{p.name}</span>
          <span className="nf-chart__tip-val">{asText(p.value, fv)}</span>
        </div>
      ))}
    </div>
  )
}

export function Frame(props: ChartBaseProps & { children: ReactNode; showLegend: boolean; legendNode?: ReactNode; overlay?: ReactNode;
  /** Series ocultas pela legenda interativa. */
  hiddenKeys?: ReadonlySet<string>
  /** Alterna a visibilidade de uma serie (legenda vira botoes). */
  onToggleSeries?: (key: string) => void
  /** Colunas próprias da tabela de leitor de tela (padrão: uma por série). */
  columns?: { key: string; label: string; cell: (row: Record<string, unknown>) => string }[] }) {
  const { label, data, xKey, xLabel, series, height = 'md', formatValue, formatX, emptyText = 'Sem dados no período.', className, showLegend, legendNode, overlay, children, hiddenKeys = new Set<string>(), onToggleSeries } = props
  const cap = useId()
  const fv = formatValue ?? ((v: number) => String(v))
  const fx = formatX ?? ((v: string | number) => String(v))
  const columns = props.columns ?? series.map((s) => ({ key: s.key, label: s.label, cell: (row: Record<string, unknown>) => asText(row[s.key], fv) }))
  if (!data.length) {
    return <figure className={['nf-chart', className].filter(Boolean).join(' ')} aria-label={label}><div className="nf-chart__empty">{emptyText}</div></figure>
  }
  return (
    <figure className={['nf-chart', className].filter(Boolean).join(' ')} aria-labelledby={cap}>
      <div className="nf-chart__plot" aria-hidden="true" style={{ height: `calc(var(--nf-s12) * ${HEIGHT_UNITS[height]})` }}>
        <ResponsiveContainer width="100%" height="100%">{children as any}</ResponsiveContainer>
        {overlay}
      </div>
      {legendNode ?? (showLegend ? (
        <ul className="nf-chart__legend" aria-hidden={onToggleSeries ? undefined : true}>
          {series.map((s, i) => (
            <li key={s.key}>
              {onToggleSeries ? (
                <button type="button" className="nf-chart__legendbtn" aria-pressed={!hiddenKeys.has(s.key)} data-off={hiddenKeys.has(s.key) ? '' : undefined} onClick={() => onToggleSeries(s.key)}>
                  <span className="nf-chart__swatch" style={{ background: color(s, i) }} />{s.label}
                </button>
              ) : (
                <><span className="nf-chart__swatch" style={{ background: color(s, i) }} />{s.label}</>
              )}
            </li>
          ))}
        </ul>
      ) : null)}
      <table className="nf-chart__table">
        <caption id={cap}>{label}</caption>
        <thead><tr><th scope="col">{xLabel ?? xKey}</th>{columns.map((c) => <th scope="col" key={c.key}>{c.label}</th>)}</tr></thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <th scope="row">{fx(row[xKey] as string | number)}</th>
              {columns.map((c) => <td key={c.key}>{c.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}


/** Anotações renderizadas dentro do gráfico cartesiano. */
export function Annotations({ items }: { items?: readonly ChartAnnotation[] }) {
  if (!items?.length) return null
  return (
    <>
      {items.map((a, i) =>
        a.type === 'line' ? (
          <ReferenceLine
            key={i}
            y={a.y}
            x={a.x}
            stroke={a.color ?? 'var(--nf-err)'}
            strokeDasharray={a.dashed === false ? undefined : '5 4'}
            strokeWidth={2}
            label={a.label ? { value: a.label, position: 'insideTopRight', fill: 'var(--nf-text2)', fontSize: 12 } : undefined}
          />
        ) : (
          <ReferenceArea
            key={i}
            x1={a.x1}
            x2={a.x2}
            fill={a.color ?? 'var(--nf-surface2)'}
            fillOpacity={0.5}
            label={a.label ? { value: a.label, position: 'insideTop', fill: 'var(--nf-text2)', fontSize: 12 } : undefined}
          />
        ),
      )}
    </>
  )
}

export const AXIS = { tickLine: false } as const
export const showLegend = (p: ChartBaseProps) => p.legend ?? p.series.length > 1

/** Estado da legenda interativa: quais series estao ocultas. Passe `hidden` e `toggle` ao Frame/grafico. */
export function useSeriesVisibility() {
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set())
  const toggle = (key: string) =>
    setHidden((h) => {
      const next = new Set(h)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  return { hidden, toggle }
}

/** Linha de referencia (meta, orcamento) ou faixa de destaque (projecao, incidente). */
export interface ChartAnnotation {
  type: 'line' | 'area'
  /** Valor no eixo de valores (linha horizontal). */
  y?: number
  /** Categoria no eixo x (linha vertical). */
  x?: string | number
  /** Faixa no eixo x. */
  x1?: string | number
  x2?: string | number
  label?: string
  /** Cor do traco/faixa. Padrão: err para linha, surface2 para faixa. */
  color?: string
  dashed?: boolean
}


/** Gradiente de barra do design system: cor da série cheia na base e dissolvendo na ponta.
 *  Empilhado segue chapado; com colorBy cada cor única ganha o seu degradê (cores repetidas o dividem). */
export function BarGradientDefs({ id, colors, horizontal }: { id: string; colors: string[]; horizontal?: boolean }) {
  return (
    <defs>
      {colors.map((c, i) => (
        <linearGradient key={i} id={`${id}-${i}`} x1="0" y1="0" x2={horizontal ? '1' : '0'} y2={horizontal ? '0' : '1'}>
          <stop offset="0%" style={{ stopColor: c, stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: c, stopOpacity: 0.45 }} />
        </linearGradient>
      ))}
    </defs>
  )
}

/** Índice da cor na lista de cores únicas → id do degradê. Cores repetidas dividem o mesmo degradê. */
export function gradientColorMap(colors: string[]): Map<string, number> {
  const map = new Map<string, number>()
  for (const c of colors) if (!map.has(c)) map.set(c, map.size)
  return map
}

export interface BarChartProps extends ChartBaseProps {
  /** 'columns' (colunas, padrão) ou 'rows' (barras horizontais, bom para rankings e rótulos longos). */
  orientation?: 'columns' | 'rows'
  stacked?: boolean
  /** Escreve o valor na ponta de cada barra (e esconde o eixo de valores). */
  showValues?: boolean
  /** Largura reservada aos rótulos das categorias no modo 'rows'. Padrão 112. */
  categoryWidth?: number
  /** Cor por linha de dados (série única), ex.: nível de risco. Cor nunca é a única pista: use junto com o rótulo da categoria. */
  colorBy?: (row: Record<string, unknown>) => string | undefined
  /** Preenchimento em degradê da cor da série (padrão true; não se aplica a empilhado). */
  gradient?: boolean
  /** Linha de dados com `projected: true` vira barra projetada: contorno tracejado sem preenchimento
   * (previsão, meta projetada) — sempre com rótulo ou legenda explicando o que é projeção. Não se aplica a empilhado. */
}

/** A projeção se vê e se explica: contorno tracejado, sem preenchimento nem brilho. */
const projectedCell = (c: string) => ({
  fill: 'transparent',
  stroke: c,
  strokeWidth: 1.6,
  strokeDasharray: '5 3',
})
const isProjected = (row: Record<string, unknown>) => row.projected === true

/** Decide a pintura da célula: projetada (tracejada) ou preenchida com brilho. Exportada para teste. */
export function barCellProps(row: Record<string, unknown>, c: string, fill: string, stacked?: boolean): Record<string, unknown> {
  if (!stacked && isProjected(row)) return projectedCell(c)
  return { fill, style: stacked ? undefined : barGlow(c) }
}

/** Brilho suave sob a barra, da própria cor (norma, regra 7): nunca sombra preta. */
const barGlow = (c: string) => ({ filter: `drop-shadow(0 var(--nf-s1) var(--nf-s2) color-mix(in srgb, ${c} 32%, transparent))` })

export function BarChart(p: BarChartProps) {
  const { data, xKey, series, orientation = 'columns', stacked, showValues, categoryWidth = 112, colorBy, gradient = true, formatValue, formatX, annotations } = p
  const rows = orientation === 'rows'
  const reduced = useReducedMotion()
  const gradId = useId().replace(/[^a-zA-Z0-9]/g, '')
  const seriesColors = series.map((s, i) => color(s, i))
  const cellColors = colorBy ? data.map((row) => colorBy(row) ?? seriesColors[0]) : []
  const useGrad = gradient && !stacked
  const gradColors = useGrad ? (colorBy ? [...new Set(cellColors)] : seriesColors) : []
  const gradIndex = gradientColorMap(gradColors)
  const { hidden, toggle } = useSeriesVisibility()
  return (
    <Frame {...p} showLegend={showLegend(p)} hiddenKeys={hidden} onToggleSeries={toggle}>
      <RBarChart data={data} layout={rows ? 'vertical' : 'horizontal'} accessibilityLayer={false} margin={{ top: 12, right: showValues ? 32 : 8, left: 0, bottom: 0 }}>
        {useGrad ? <BarGradientDefs id={gradId} colors={gradColors} horizontal={rows} /> : null}
        <CartesianGrid vertical={rows} horizontal={!rows} />
        {rows ? (
          <>
            <XAxis type="number" hide={showValues} tickFormatter={formatValue} allowDecimals={false} {...AXIS} />
            <YAxis type="category" dataKey={xKey} width={categoryWidth} tickFormatter={formatX} {...AXIS} />
          </>
        ) : (
          <>
            <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
            <YAxis tickFormatter={formatValue} width={showValues ? 0 : 96} hide={showValues} allowDecimals={false} {...AXIS} axisLine={false} />
          </>
        )}
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} cursor={{ fill: 'var(--nf-surface2)' }} />
        <Annotations items={annotations} />
        {series.map((s, i) => (
          <Bar key={s.key} dataKey={s.key} name={s.label} fill={useGrad ? `url(#${gradId}-${i})` : color(s, i)} stackId={stacked ? 's' : undefined} radius={stacked ? 0 : 6} hide={hidden.has(s.key)} isAnimationActive={!reduced}>
            {colorBy
              ? data.map((row, j) => { const cc = cellColors[j]; return <Cell key={j} {...barCellProps(row, cc, useGrad ? `url(#${gradId}-${gradIndex.get(cc)})` : cc, stacked)} /> })
              : stacked ? null : data.map((row, j) => <Cell key={j} {...barCellProps(row, color(s, i), useGrad ? `url(#${gradId}-${i})` : color(s, i), stacked)} />)}
            {showValues ? <LabelList dataKey={s.key} position={rows ? 'right' : 'top'} formatter={(v: unknown) => (formatValue ? formatValue(asNum(v)) : String(v))} /> : null}
          </Bar>
        ))}
      </RBarChart>
    </Frame>
  )
}

export interface ComboSeries extends ChartSeries {
  /** 'bar' (padrão), 'line', 'area' ou 'range' (faixa: o valor da linha é `[mínimo, máximo]`, ex.: intervalo de previsão). */
  type?: 'bar' | 'line' | 'area' | 'range'
  /** Linha tracejada (ex.: meta, orçamento, previsão). A diferença não depende só da cor. */
  dashed?: boolean
  /** Marca cada ponto da linha ou da área. */
  dots?: boolean
  /** Cor por linha de dados, só em 'bar' (ex.: estouro de orçamento). Cor nunca é a única pista. */
  colorBy?: (row: Record<string, unknown>) => string | undefined
}

export interface ComboChartProps extends Omit<ChartBaseProps, 'series'> {
  series: ComboSeries[]
  /** Eixo de valores: a partir de 'zero' (padrão) ou ajustado aos dados ('auto', só sem barras). */
  yDomain?: 'zero' | 'auto'
}

/** Barras, linhas, áreas e faixa no mesmo eixo (ex.: realizado x orçamento x previsão). Um único eixo de valores. */
export function ComboChart(p: ComboChartProps) {
  const { data, xKey, series, yDomain = 'zero', formatValue, formatX, annotations } = p
  const reduced = useReducedMotion()
  const { hidden, toggle } = useSeriesVisibility()
  const dash = (s: ComboSeries) => (s.dashed ? '5 4' : undefined)
  const auto = yDomain === 'auto' && !series.some((s) => (s.type ?? 'bar') === 'bar')
  const comboGradId = useId().replace(/[^a-zA-Z0-9]/g, '')
  const comboColors = series.map((s, i) => color(s, i))
  return (
    <Frame {...p} showLegend={showLegend(p)} hiddenKeys={hidden} onToggleSeries={toggle}>
      <RComposedChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <BarGradientDefs id={comboGradId} colors={comboColors} />
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
        <YAxis tickFormatter={formatValue} width={96} allowDecimals={false} domain={auto ? ['auto', 'auto'] : undefined} {...AXIS} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} cursor={{ fill: 'var(--nf-surface2)' }} />
        <Annotations items={annotations} />
        {series.map((s, i) => {
          const c = color(s, i)
          const common = { key: s.key, dataKey: s.key, name: s.label, isAnimationActive: !reduced, hide: hidden.has(s.key) }
          if (s.type === 'line') return <Line {...common} key={s.key} type="monotone" stroke={c} strokeWidth={2} strokeDasharray={dash(s)} dot={s.dots ? { r: 3 } : false} />
          if (s.type === 'area') return <Area {...common} key={s.key} type="monotone" stroke={c} strokeWidth={2} strokeDasharray={dash(s)} fill={c} fillOpacity={0.15} dot={s.dots ? { r: 3 } : false} />
          if (s.type === 'range') return <Area {...common} key={s.key} type="monotone" stroke="none" fill={c} fillOpacity={0.16} />
          return (
            <Bar {...common} key={s.key} fill={s.colorBy ? c : `url(#${comboGradId}-${i})`} radius={[6, 6, 0, 0]}>
              {s.colorBy ? data.map((row, j) => <Cell key={j} fill={s.colorBy!(row) ?? c} />) : null}
            </Bar>
          )
        })}
      </RComposedChart>
    </Frame>
  )
}

export interface AreaChartProps extends ChartBaseProps { stacked?: boolean }

export function AreaChart(p: AreaChartProps) {
  const { data, xKey, series, stacked, formatValue, formatX, annotations } = p
  const reduced = useReducedMotion()
  const { hidden, toggle } = useSeriesVisibility()
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <Frame {...p} showLegend={showLegend(p)} hiddenKeys={hidden} onToggleSeries={toggle}>
      <RAreaChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <defs>
          {series.map((s, i) => (
            <linearGradient key={s.key} id={`nf-ag-${gid}-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color(s, i)} stopOpacity={0.32} />
              <stop offset="100%" stopColor={color(s, i)} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
        <YAxis tickFormatter={formatValue} width={96} allowDecimals={false} {...AXIS} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} cursor={{ stroke: 'var(--nf-border)', strokeDasharray: '4 4' }} />
        <Annotations items={annotations} />
        {series.map((s, i) => (
          <Area key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2} fill={`url(#nf-ag-${gid}-${i})`} stackId={stacked ? 's' : undefined} hide={hidden.has(s.key)} isAnimationActive={!reduced} />
        ))}
      </RAreaChart>
    </Frame>
  )
}

export function LineChart(p: ChartBaseProps) {
  const { data, xKey, series, formatValue, formatX, annotations } = p
  const reduced = useReducedMotion()
  const { hidden, toggle } = useSeriesVisibility()
  return (
    <Frame {...p} showLegend={showLegend(p)} hiddenKeys={hidden} onToggleSeries={toggle}>
      <RLineChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
        <YAxis tickFormatter={formatValue} width={96} allowDecimals={false} {...AXIS} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} cursor={{ stroke: 'var(--nf-border)', strokeDasharray: '4 4' }} />
        <Annotations items={annotations} />
        {series.map((s, i) => (
          <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2} dot={false} hide={hidden.has(s.key)} isAnimationActive={!reduced} />
        ))}
      </RLineChart>
    </Frame>
  )
}

export interface DonutChartProps {
  /** Nome acessível do gráfico (obrigatório): vira a legenda da tabela de leitor de tela. */
  label: string
  data: Record<string, unknown>[]
  /** Chave do nome de cada fatia. */
  nameKey: string
  /** Chave do valor de cada fatia (número >= 0). */
  valueKey: string
  /** Título da coluna dos nomes na tabela de leitor de tela (padrão: a própria chave). */
  nameLabel?: string
  /** Título da coluna dos valores na tabela de leitor de tela e no tooltip (padrão: 'Valor'). */
  valueLabel?: string
  /** 'sm' ≈ 168, 'md' ≈ 240, 'lg' ≈ 336 de altura. Padrão 'md'. */
  height?: ChartHeight
  /** Formata os valores no tooltip, na legenda e na tabela. */
  formatValue?: (value: number) => string
  /** Cor por fatia (ex.: nível de risco). Padrão: `--nf-chart-N` na ordem. Cor nunca é a única pista: a legenda traz nome, valor e %. */
  colorBy?: (row: Record<string, unknown>) => string | undefined
  /** Texto de apoio sob o total no centro (ex.: 'riscos'). O total é a soma dos valores; omita para não mostrar o centro. */
  centerLabel?: string
  /** Texto quando `data` vem vazio ou soma zero. */
  emptyText?: string
  className?: string
}

/** Rosca: parte de um todo com poucas categorias (até 6). Legenda com rótulo direto (nome, valor e %) e tabela para leitor de tela. */
export function DonutChart(p: DonutChartProps) {
  const { data, nameKey, valueKey, nameLabel, valueLabel = 'Valor', height, formatValue, colorBy, centerLabel, emptyText, className, label } = p
  const fv = formatValue ?? ((v: number) => String(v))
  const rows = data.filter((r) => asNum(r[valueKey]) > 0)
  const total = rows.reduce((sum, r) => sum + asNum(r[valueKey]), 0)
  const series: ChartSeries[] = [{ key: valueKey, label: valueLabel }]
  const fill = (row: Record<string, unknown>, i: number) => colorBy?.(row) ?? color(series[0], i)
  const pct = (v: number) => `${Math.round((v / total) * 100)}%`
  const frameData = total > 0 ? data : []
  const donutGid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const sliceColors = rows.map((r, i) => fill(r, i))
  const sliceUnique = [...new Set(sliceColors)]
  const sliceIndex = gradientColorMap(sliceUnique)
  const donutFill = (c: string, _r: Record<string, unknown>, _i: number) => `url(#${donutGid}-${sliceIndex.get(c)})`
  return (
    <Frame label={label} data={frameData} xKey={nameKey} xLabel={nameLabel} series={series} height={height} formatValue={fv} emptyText={emptyText} className={className}
      showLegend={false}
      legendNode={(
        <ul className="nf-chart__legend nf-chart__legend--values" aria-hidden="true">
          {rows.map((r, i) => (
            <li key={String(r[nameKey])}>
              <span className="nf-chart__swatch" style={{ background: fill(r, i) }} />
              {String(r[nameKey])}
              <strong className="nf-chart__legend-val">{fv(asNum(r[valueKey]))} · {pct(asNum(r[valueKey]))}</strong>
            </li>
          ))}
        </ul>
      )}
      overlay={centerLabel !== undefined ? (
        <div className="nf-chart__center" aria-hidden="true">
          <span className="nf-chart__center-val">{fv(total)}</span>
          <span className="nf-chart__center-label">{centerLabel}</span>
        </div>
      ) : null}
    >
      <RPieChart accessibilityLayer={false}>
        <defs>
          {sliceUnique.map((c) => (
            <linearGradient key={c} id={`${donutGid}-${sliceIndex.get(c)}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: c, stopOpacity: 0.72 }} />
              <stop offset="100%" style={{ stopColor: c, stopOpacity: 1 }} />
            </linearGradient>
          ))}
        </defs>
        <Tooltip content={<DonutTip fv={fv} total={total} />} />
        <Pie data={rows} dataKey={valueKey} nameKey={nameKey} innerRadius="62%" outerRadius="92%" paddingAngle={rows.length > 1 ? 2 : 0} stroke="var(--nf-surface)" strokeWidth={2} isAnimationActive={false} rootTabIndex={-1}>
          {rows.map((r, i) => <Cell key={String(r[nameKey])} fill={donutFill(fill(r, i), r, i)} />)}
        </Pie>
      </RPieChart>
    </Frame>
  )
}

function DonutTip({ active, payload, fv, total }: any) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  const v = asNum(p.value)
  return (
    <div className="nf-chart__tip">
      <div className="nf-chart__tip-row">
        <span className="nf-chart__swatch" style={{ background: p.payload?.fill ?? p.fill }} aria-hidden="true" />
        <span>{p.name}</span>
        <span className="nf-chart__tip-val">{fv(v)} · {Math.round((v / total) * 100)}%</span>
      </div>
    </div>
  )
}
