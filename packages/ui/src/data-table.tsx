import { Search } from 'lucide-react'
import type { KeyboardEvent, ReactNode } from 'react'
import { Tooltip } from './tooltip'

export type SortDirection = 'asc' | 'desc'
export interface SortState {
  key: string
  direction: SortDirection
}

export interface DataTableColumn<Row> {
  /** Chave da coluna (também o índice padrão para ler o valor da linha). */
  key: string
  header: ReactNode
  /** Renderização própria da célula; sem ela, mostra `row[key]` ou "—". */
  cell?: (row: Row) => ReactNode
  /** Chave de ordenação enviada ao servidor. Sem ela, a coluna não ordena. */
  sortKey?: string
  align?: 'start' | 'end'
  /** Fonte mono miúda na célula — anatomia de identificador e data/hora (regra 40). */
  mono?: boolean
  /** Linha secundária miúda e apagada sob o valor principal — célula de duas linhas
   *  (nome + e-mail, assunto + produto). O principal trunca com reticências (regra 39). */
  sub?: (row: Row) => ReactNode
  /** Texto trunca com reticências e se revela completo no tooltip (mouse ou foco de teclado).
   *  Padrão: true para valores de texto simples; false em colunas de número/data/badge. */
  truncate?: boolean
  /** Largura fixa da coluna em tokens (ex.: 'calc(var(--nf-s12) * 3.5)'). Ao declarar em qualquer coluna, a tabela
   *  inteira passa a layout fixo: as colunas com largura ficam reservadas e as demais dividem
   *  o espaço restante — o truncamento com reticências acontece na borda real da célula, usando
   *  o espaço disponível em vez do teto de 36ch. Padrão para coluna de texto longo principal
   *  (descrição, resumo): dê largura às colunas estreitas e deixe-a sem, para flexar. */
  width?: string
}

export interface DataTableProps<Row> {
  /** Nome da tabela para leitores de tela (legenda visualmente oculta). */
  caption: string
  columns: readonly DataTableColumn<Row>[]
  rows: readonly Row[]
  rowKey: (row: Row) => string | number
  sort?: SortState | null
  onSortChange?: (sort: SortState) => void
  /** Torna a linha clicável. Ela vira focável e responde a Enter e Espaço. */
  onRowClick?: (row: Row) => void
  /** Texto quando não há linhas; diga o que falta e como resolver. */
  emptyMessage?: ReactNode
  className?: string
  /** Densidade das linhas: compacta (telas operacionais), padrão ou confortável. */
  density?: 'compact' | 'standard' | 'comfortable'
  /** Busca controlada exibida na barra de ferramentas da tabela. */
  search?: string
  onSearchChange?: (q: string) => void
  searchPlaceholder?: string
  /** Filtros como chips de alternância (ex.: status). */
  filters?: readonly { key: string; label: string; active: boolean; onToggle: () => void }[]
  /** Seleção de linhas com checkbox: ids selecionados e callback. */
  selection?: { selected: ReadonlySet<string | number>; onChange: (next: Set<string | number>) => void }
  selectionLabel?: string
  /** Dropdowns de filtro na barra de ferramentas, com micro-rótulo em versalhete
   *  (regra 40: busca, depois os dropdowns, na lateral direita da toolbar). */
  selects?: readonly {
    key: string
    label: string
    value: string
    options: readonly { value: string; label: string }[]
    onChange: (value: string) => void
  }[]
  /** Ações utilitárias no fim da barra de ferramentas (ex.: exportar CSV). */
  toolbarActions?: ReactNode
  /** Estado vazio rico (regra 40): ícone, título que diz o que falta e texto que orienta a ação. */
  emptyState?: { icon?: ReactNode; title: string; text: string }
}

/**
 * Tabela de dados controlada: a ordenação (cabeçalho como botão + aria-sort), a busca e a paginação ficam com quem usa
 * (normalmente o servidor). Combine com `Pagination` e `Card flush`.
 */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  onSortChange,
  onRowClick,
  emptyMessage = 'Nenhum registro.',
  className,
  density = 'standard',
  search,
  onSearchChange,
  searchPlaceholder = 'Buscar…',
  filters,
  selection,
  selectionLabel = 'Selecionar linha',
  selects,
  toolbarActions,
  emptyState,
}: DataTableProps<Row>) {
  const allKeys = rows.map(rowKey)
  const allSelected = selection ? allKeys.length > 0 && allKeys.every((k) => selection.selected.has(k)) : false
  const toggleAll = () => {
    if (!selection) return
    const next = new Set(selection.selected)
    if (allSelected) allKeys.forEach((k) => next.delete(k))
    else allKeys.forEach((k) => next.add(k))
    selection.onChange(next)
  }
  const toggleOne = (k: string | number) => {
    if (!selection) return
    const next = new Set(selection.selected)
    if (next.has(k)) next.delete(k)
    else next.add(k)
    selection.onChange(next)
  }
  const hasToolbar = onSearchChange || (filters && filters.length > 0) || (selects && selects.length > 0) || toolbarActions
  const toggle = (c: DataTableColumn<Row>) => {
    if (!c.sortKey || !onSortChange) return
    const same = sort?.key === c.sortKey
    onSortChange({ key: c.sortKey, direction: same && sort?.direction === 'asc' ? 'desc' : 'asc' })
  }
  const onKey = (e: KeyboardEvent<HTMLTableRowElement>, row: Row) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onRowClick?.(row)
    }
  }
  return (
    <div className="nf-table__wrap">
      {hasToolbar ? (
        <div className="nf-table__toolbar">
          {onSearchChange ? (
            <span className="nf-table__searchwrap">
              <span className="nf-table__searchicon" aria-hidden="true"><Search size={14} /></span>
              <input
                type="search"
                className="nf-table__search"
                value={search ?? ''}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </span>
          ) : null}
          {filters?.map((f) => (
            <button
              key={f.key}
              type="button"
              className="nf-table__chip"
              aria-pressed={f.active}
              data-active={f.active ? '' : undefined}
              onClick={f.onToggle}
            >
              {f.label}
            </button>
          ))}
          <span className="nf-table__toolbar-end">
            {selects?.map((s) => (
              <span key={s.key} className="nf-table__selectwrap">
                <label className="nf-table__selectlabel" htmlFor={`nf-table-select-${s.key}`}>{s.label}:</label>
                <select
                  id={`nf-table-select-${s.key}`}
                  className="nf-table__select"
                  value={s.value}
                  onChange={(e) => s.onChange(e.target.value)}
                >
                  {s.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </span>
            ))}
            {toolbarActions}
          </span>
        </div>
      ) : null}
    <div className={['nf-table__scroll', className].filter(Boolean).join(' ')} role="region" aria-label={caption} tabIndex={0}>
      <table className="nf-table" data-density={density} data-layout={columns.some((c) => c.width) ? 'fixed' : undefined}>
        <caption className="nf-sr-only">{caption}</caption>
        <thead>
          <tr>
            {selection ? (
              <th scope="col" className="nf-table__selcol">
                <input
                  type="checkbox"
                  className="nf-table__check"
                  checked={allSelected}
                  aria-label="Selecionar todas as linhas"
                  onChange={toggleAll}
                />
              </th>
            ) : null}
            {columns.map((c) => {
              const active = c.sortKey && sort?.key === c.sortKey
              const glyph = !active ? '↕' : sort?.direction === 'asc' ? '↑' : '↓'
              return (
                <th
                  key={c.key}
                  scope="col"
                  data-align={c.align}
                  style={c.width ? { width: c.width } : undefined}
                  aria-sort={active ? (sort?.direction === 'asc' ? 'ascending' : 'descending') : c.sortKey ? 'none' : undefined}
                >
                  {c.sortKey && onSortChange ? (
                    <button type="button" className="nf-table__sort" onClick={() => toggle(c)}>
                      {c.header}
                      <span className="nf-table__sortglyph" aria-hidden="true" data-active={active ? '' : undefined}>{glyph}</span>
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="nf-table__empty" colSpan={columns.length + (selection ? 1 : 0)}>
                {emptyState ? (
                  <span className="nf-table__emptybox">
                    {emptyState.icon ? <span className="nf-table__emptyicon" aria-hidden="true">{emptyState.icon}</span> : null}
                    <b className="nf-table__emptytitle">{emptyState.title}</b>
                    <span className="nf-table__emptytext">{emptyState.text}</span>
                  </span>
                ) : emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={rowKey(row)}
                data-clickable={onRowClick ? '' : undefined}
                data-selected={selection?.selected.has(rowKey(row)) ? '' : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={onRowClick ? (e) => onKey(e, row) : undefined}
              >
                {selection ? (
                  <td className="nf-table__selcol" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="nf-table__check"
                      checked={selection.selected.has(rowKey(row))}
                      aria-label={`${selectionLabel}: ${rowKey(row)}`}
                      onChange={() => toggleOne(rowKey(row))}
                    />
                  </td>
                ) : null}
                {columns.map((c) => {
                  const raw = c.cell ? c.cell(row) : ((row as Record<string, unknown>)[c.key] as ReactNode) ?? '—'
                  const text = extractText(raw)
                  const trunc = c.truncate ?? text.length > 0
                  const main = trunc && text ? <Truncated text={text}>{raw}</Truncated> : raw
                  return (
                    <td key={c.key} data-align={c.align} data-mono={c.mono ? '' : undefined}>
                      {c.sub ? (
                        <span className="nf-table__twoline">
                          {main}
                          <Truncated text={extractText(c.sub(row)) || ' '} className="nf-table__sub">{c.sub(row)}</Truncated>
                        </span>
                      ) : main}
                    </td>
                  )
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
    </div>
  )
}

/** Texto em linha única truncado com reticências; o conteúdo completo aparece no
 *  tooltip ao passar o mouse ou focar com o teclado (regra 39). Focável para o
 *  tooltip abrir sem mouse. */
export function Truncated({ text, className, children }: { text: string; className?: string; children?: ReactNode }) {
  const span = (
    <span tabIndex={0} className={['nf-table__trunc', className].filter(Boolean).join(' ')}>
      {children ?? text}
    </span>
  )
  return <Tooltip content={text}>{span}</Tooltip>
}

/** Extrai o texto de um conteúdo React simples (texto dentro de <b>, <span>, fragmentos).
 *  Usado para truncar com tooltip mesmo célula com renderer customizado (regra 39):
 *  nenhuma célula quebra linha — o que tem texto trunca, o que é só ícone/ação fica de fora. */
function extractText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (typeof node === 'object' && 'props' in (node as object)) {
    return extractText((node as { props: { children?: ReactNode } }).props.children)
  }
  return ''
}
