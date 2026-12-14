import { useId, type ReactNode } from 'react'
import {
  Area, AreaChart as RAreaChart, Bar, BarChart as RBarChart, CartesianGrid, Cell, ComposedChart as RComposedChart, Line, LineChart as RLineChart,
  LabelList, Pie, PieChart as RPieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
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
}

export const color = (s: ChartSeries, i: number) => s.color ?? `var(--nf-chart-${(i % 6) + 1})`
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

export function Frame(props: ChartBaseProps & { children: ReactNode; showLegend: boolean; legendNode?: ReactNode; overlay?: ReactNode
  /** Colunas próprias da tabela de leitor de tela (padrão: uma por série). */
  columns?: { key: string; label: string; cell: (row: Record<string, unknown>) => string }[] }) {
  const { label, data, xKey, xLabel, series, height = 'md', formatValue, formatX, emptyText = 'Sem dados no período.', className, showLegend, legendNode, overlay, children } = props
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
        <ul className="nf-chart__legend" aria-hidden="true">
          {series.map((s, i) => (
            <li key={s.key}><span className="nf-chart__swatch" style={{ background: color(s, i) }} />{s.label}</li>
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

export const AXIS = { tickLine: false } as const
export const showLegend = (p: ChartBaseProps) => p.legend ?? p.series.length > 1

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
}

export function BarChart(p: BarChartProps) {
  const { data, xKey, series, orientation = 'columns', stacked, showValues, categoryWidth = 112, colorBy, formatValue, formatX } = p
  const rows = orientation === 'rows'
  return (
    <Frame {...p} showLegend={showLegend(p)}>
      <RBarChart data={data} layout={rows ? 'vertical' : 'horizontal'} accessibilityLayer={false} margin={{ top: 12, right: showValues ? 32 : 8, left: 0, bottom: 0 }}>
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
        {series.map((s, i) => (
          <Bar key={s.key} dataKey={s.key} name={s.label} fill={color(s, i)} stackId={stacked ? 's' : undefined} radius={stacked ? 0 : 4} isAnimationActive={false}>
            {colorBy ? data.map((row, j) => <Cell key={j} fill={colorBy(row) ?? color(s, i)} />) : null}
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
  const { data, xKey, series, yDomain = 'zero', formatValue, formatX } = p
  const dash = (s: ComboSeries) => (s.dashed ? '5 4' : undefined)
  const auto = yDomain === 'auto' && !series.some((s) => (s.type ?? 'bar') === 'bar')
  return (
    <Frame {...p} showLegend={showLegend(p)}>
      <RComposedChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
        <YAxis tickFormatter={formatValue} width={96} allowDecimals={false} domain={auto ? ['auto', 'auto'] : undefined} {...AXIS} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} cursor={{ fill: 'var(--nf-surface2)' }} />
        {series.map((s, i) => {
          const c = color(s, i)
          const common = { key: s.key, dataKey: s.key, name: s.label, isAnimationActive: false }
          if (s.type === 'line') return <Line {...common} key={s.key} type="monotone" stroke={c} strokeWidth={2} strokeDasharray={dash(s)} dot={s.dots ? { r: 3 } : false} />
          if (s.type === 'area') return <Area {...common} key={s.key} type="monotone" stroke={c} strokeWidth={2} strokeDasharray={dash(s)} fill={c} fillOpacity={0.15} dot={s.dots ? { r: 3 } : false} />
          if (s.type === 'range') return <Area {...common} key={s.key} type="monotone" stroke="none" fill={c} fillOpacity={0.16} />
          return (
            <Bar {...common} key={s.key} fill={c} radius={[4, 4, 0, 0]}>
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
  const { data, xKey, series, stacked, formatValue, formatX } = p
  return (
    <Frame {...p} showLegend={showLegend(p)}>
      <RAreaChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
        <YAxis tickFormatter={formatValue} width={96} allowDecimals={false} {...AXIS} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} />
        {series.map((s, i) => (
          <Area key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2} fill={color(s, i)} fillOpacity={0.15} stackId={stacked ? 's' : undefined} isAnimationActive={false} />
        ))}
      </RAreaChart>
    </Frame>
  )
}

export function LineChart(p: ChartBaseProps) {
  const { data, xKey, series, formatValue, formatX } = p
  return (
    <Frame {...p} showLegend={showLegend(p)}>
      <RLineChart data={data} accessibilityLayer={false} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={xKey} tickFormatter={formatX} {...AXIS} />
        <YAxis tickFormatter={formatValue} width={96} allowDecimals={false} {...AXIS} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} />
        {series.map((s, i) => (
          <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2} dot={false} isAnimationActive={false} />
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
        <Tooltip content={<DonutTip fv={fv} total={total} />} />
        <Pie data={rows} dataKey={valueKey} nameKey={nameKey} innerRadius="62%" outerRadius="92%" paddingAngle={rows.length > 1 ? 2 : 0} stroke="var(--nf-surface)" strokeWidth={2} isAnimationActive={false}>
          {rows.map((r, i) => <Cell key={String(r[nameKey])} fill={fill(r, i)} />)}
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
