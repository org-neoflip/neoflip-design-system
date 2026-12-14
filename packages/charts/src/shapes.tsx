/* Gráficos que não usam eixo de categorias: radar, treemap e matriz de dispersão com quadrantes. */
import {
  CartesianGrid, Cell, LabelList, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart as RRadarChart,
  ReferenceArea, Scatter, ScatterChart, Tooltip, Treemap as RTreemap, XAxis, YAxis, ZAxis,
} from 'recharts'
import { AXIS, asNum, asText, color, Frame, showLegend, Tip, type ChartBaseProps, type ChartHeight } from './chart.js'

type Row = Record<string, unknown>

/** Topo "redondo" do eixo, com folga sobre o maior valor (evita marcas como 206999,9999). */
export function niceMax(v: number) {
  const top = v > 0 ? v * 1.1 : 1
  const step = 10 ** Math.floor(Math.log10(top)) / 2
  return Math.ceil(top / step) * step
}

export interface RadarChartProps extends ChartBaseProps {
  /** Valor da borda do radar (ex.: 100 para uma nota de 0 a 100). Padrão: o maior valor dos dados. */
  max?: number
}

/** Radar: compara poucas dimensões (3 a 10) numa mesma escala. `xKey` é o nome da dimensão. */
export function RadarChart(p: RadarChartProps) {
  const { data, xKey, series, max, formatValue, formatX } = p
  return (
    <Frame {...p} showLegend={showLegend(p)}>
      <RRadarChart data={data} outerRadius="72%" accessibilityLayer={false}>
        <PolarGrid stroke="var(--nf-border-subtle)" />
        <PolarAngleAxis dataKey={xKey} tickFormatter={formatX} />
        <PolarRadiusAxis domain={[0, max ?? 'auto']} tick={false} axisLine={false} />
        <Tooltip content={<Tip formatValue={formatValue} formatX={formatX} />} />
        {series.map((s, i) => (
          <Radar key={s.key} dataKey={s.key} name={s.label} stroke={color(s, i)} strokeWidth={2} fill={color(s, i)} fillOpacity={0.25} isAnimationActive={false} />
        ))}
      </RRadarChart>
    </Frame>
  )
}

export interface TreemapProps {
  /** Nome acessível do gráfico (obrigatório): vira a legenda da tabela de leitor de tela. */
  label: string
  data: Row[]
  nameKey: string
  /** Chave do valor (número >= 0): define a área. */
  valueKey: string
  nameLabel?: string
  valueLabel?: string
  height?: ChartHeight
  formatValue?: (value: number) => string
  /** Cor por bloco. Padrão: `--nf-chart-N` na ordem. O nome escrito no bloco (e a tabela) identifica cada um. */
  colorBy?: (row: Row) => string | undefined
  emptyText?: string
  className?: string
}

/* Bloco com fundo claro da cor, contorno na cor e texto em --nf-text: contraste garantido nos dois temas. */
function Block({ x, y, width, height, depth, name, value, fill, fv }: any) {
  if (depth !== 1 || width < 4 || height < 4) return null
  const chars = Math.floor((width - 16) / 7)
  const full = String(name)
  const val = fv(asNum(value))
  return (
    <g>
      <rect x={x + 1} y={y + 1} width={width - 2} height={height - 2} rx={4} fill={fill} fillOpacity={0.18} stroke={fill} strokeWidth={2} />
      {width > 64 && height > 28 && <text className="nf-chart__block-name" x={x + 8} y={y + 18}>{full.length > chars ? `${full.slice(0, chars - 1)}…` : full}</text>}
      {width > 64 && height > 46 && val.length <= chars && <text className="nf-chart__block-val" x={x + 8} y={y + 34}>{val}</text>}
    </g>
  )
}

/** Treemap: parte de um todo com muitas categorias; a área é o valor. */
export function Treemap(p: TreemapProps) {
  const { data, nameKey, valueKey, nameLabel, valueLabel = 'Valor', height, formatValue, colorBy, emptyText, className, label } = p
  const fv = formatValue ?? ((v: number) => String(v))
  const series = [{ key: valueKey, label: valueLabel }]
  const blocks = data.filter((r) => asNum(r[valueKey]) > 0).map((r, i) => ({ name: String(r[nameKey]), value: asNum(r[valueKey]), color: colorBy?.(r) ?? color({ key: '', label: '' }, i) }))
  return (
    <Frame label={label} data={blocks.length ? data : []} xKey={nameKey} xLabel={nameLabel} series={series} height={height} formatValue={fv} emptyText={emptyText} className={className} showLegend={false}>
      <RTreemap data={blocks} dataKey="value" isAnimationActive={false}
        content={(n: any) => <Block {...n} fill={blocks[n.index]?.color} fv={fv} />}>
        <Tooltip content={<BlockTip fv={fv} />} />
      </RTreemap>
    </Frame>
  )
}

function BlockTip({ active, payload, fv }: any) {
  const row = active ? payload?.[0]?.payload : null
  if (!row) return null
  return (
    <div className="nf-chart__tip">
      <div className="nf-chart__tip-row"><span>{row.name}</span><span className="nf-chart__tip-val">{fv(asNum(row.value))}</span></div>
    </div>
  )
}

export interface MatrixQuadrant {
  label: string
  /** Cor do fundo (suave). Padrão: sem fundo. */
  color?: string
}

export interface MatrixChartProps {
  /** Nome acessível do gráfico (obrigatório): vira a legenda da tabela de leitor de tela. */
  label: string
  data: Row[]
  nameKey: string
  xKey: string
  yKey: string
  /** Título do eixo horizontal (e da coluna na tabela). */
  xLabel: string
  yLabel: string
  xDomain: [number, number]
  /** Padrão: de 0 ao maior valor, com folga. */
  yDomain?: [number, number]
  xTicks?: number[]
  formatX?: (value: number) => string
  formatY?: (value: number) => string
  /** Onde cortar os quadrantes. Padrão: o meio de cada eixo. */
  xSplit?: number
  ySplit?: number
  quadrants?: { topLeft: MatrixQuadrant; topRight: MatrixQuadrant; bottomLeft: MatrixQuadrant; bottomRight: MatrixQuadrant }
  /** Chave que define o tamanho da bolha. */
  sizeKey?: string
  /** Chave do texto curto dentro da bolha (ex.: posição no ranking). */
  pointLabelKey?: string
  /** Cor por ponto. Explique com `colorLegend` e com uma coluna em `details`: cor nunca é a única pista. */
  colorBy?: (row: Row) => string | undefined
  colorLegend?: { label: string; color: string }[]
  /** Informações extras no tooltip e na tabela de leitor de tela. */
  details?: { label: string; value: (row: Row) => string }[]
  height?: ChartHeight
  emptyText?: string
  className?: string
}

/** Matriz de dispersão com quadrantes (ex.: esforço x economia, para priorizar). */
export function MatrixChart(p: MatrixChartProps) {
  const { data, nameKey, xKey, yKey, xLabel, yLabel, xDomain, xTicks, quadrants, sizeKey, pointLabelKey, colorBy, colorLegend, details = [], height = 'lg' } = p
  const fx = p.formatX ?? ((v: number) => String(v))
  const fy = p.formatY ?? ((v: number) => String(v))
  const yDomain = p.yDomain ?? [0, niceMax(Math.max(...data.map((r) => asNum(r[yKey])), 0))]
  const xSplit = p.xSplit ?? (xDomain[0] + xDomain[1]) / 2
  const ySplit = p.ySplit ?? (yDomain[0] + yDomain[1]) / 2
  const quadrantOf = (r: Row) => {
    if (!quadrants) return ''
    const top = asNum(r[yKey]) >= ySplit
    const left = asNum(r[xKey]) < xSplit
    return quadrants[top ? (left ? 'topLeft' : 'topRight') : left ? 'bottomLeft' : 'bottomRight'].label
  }
  const columns = [
    { key: xKey, label: xLabel, cell: (r: Row) => asText(r[xKey], fx) },
    { key: yKey, label: yLabel, cell: (r: Row) => asText(r[yKey], fy) },
    ...(quadrants ? [{ key: '__q', label: 'Quadrante', cell: quadrantOf }] : []),
    ...details.map((d) => ({ key: d.label, label: d.label, cell: d.value })),
  ]
  const areas = quadrants && ([
    ['topLeft', xDomain[0], xSplit, ySplit, yDomain[1], 'insideTopLeft'],
    ['topRight', xSplit, xDomain[1], ySplit, yDomain[1], 'insideTopRight'],
    ['bottomLeft', xDomain[0], xSplit, yDomain[0], ySplit, 'insideBottomLeft'],
    ['bottomRight', xSplit, xDomain[1], yDomain[0], ySplit, 'insideBottomRight'],
  ] as const)
  return (
    <Frame label={p.label} data={data} xKey={nameKey} xLabel="Item" series={[]} columns={columns} height={height} emptyText={p.emptyText}
      className={['nf-chart--matrix', p.className].filter(Boolean).join(' ')} showLegend={false}
      legendNode={colorLegend ? (
        <ul className="nf-chart__legend" aria-hidden="true">
          {colorLegend.map((l) => <li key={l.label}><span className="nf-chart__swatch" style={{ background: l.color }} />{l.label}</li>)}
        </ul>
      ) : null}>
      <ScatterChart accessibilityLayer={false} margin={{ top: 16, right: 24, left: 0, bottom: 24 }}>
        <CartesianGrid />
        {areas && areas.map(([k, x1, x2, y1, y2, position]) => (
          <ReferenceArea key={k} x1={x1} x2={x2} y1={y1} y2={y2} fill={quadrants![k].color ?? 'transparent'} fillOpacity={0.08}
            label={{ value: quadrants![k].label, position, fill: 'var(--nf-text2)', fontSize: 11, fontWeight: 700 }} />
        ))}
        <XAxis type="number" dataKey={xKey} name={xLabel} domain={xDomain} ticks={xTicks} tickFormatter={fx} {...AXIS}
          label={{ value: xLabel, position: 'bottom', fill: 'var(--nf-text2)', fontSize: 11 }} />
        <YAxis type="number" dataKey={yKey} name={yLabel} domain={yDomain} tickFormatter={fy} width={96} {...AXIS} />
        {sizeKey && <ZAxis type="number" dataKey={sizeKey} range={[360, 1600]} />}
        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }: any) => {
          const r: Row | undefined = active ? payload?.[0]?.payload : undefined
          if (!r) return null
          return (
            <div className="nf-chart__tip">
              <p className="nf-chart__tip-title">{String(r[nameKey])}</p>
              {columns.map((c) => <div className="nf-chart__tip-row" key={c.key}><span>{c.label}</span><span className="nf-chart__tip-val">{c.cell(r)}</span></div>)}
            </div>
          )
        }} />
        <Scatter data={data} isAnimationActive={false}>
          {data.map((r, i) => <Cell key={i} fill={colorBy?.(r) ?? 'var(--nf-chart-1)'} />)}
          {pointLabelKey && <LabelList dataKey={pointLabelKey} position="center" style={{ fill: 'var(--nf-surface)', fontWeight: 700, pointerEvents: 'none' }} />}
        </Scatter>
      </ScatterChart>
    </Frame>
  )
}
