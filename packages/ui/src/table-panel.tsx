import type { ReactNode } from 'react'
import { Card } from './card.js'
import { DataTable, type DataTableProps } from './data-table.js'
import { Pagination } from './pagination.js'

export interface TablePanelPagination {
  page: number
  pageSize: number
  total: number
  pageSizeOptions?: readonly number[]
  onPageChange: (page: number) => void
  onPageSizeChange?: (size: number) => void
}

export interface TablePanelProps<Row> extends DataTableProps<Row> {
  /** Título do painel — só quando a página tem mais de um painel e o nome não é redundante
   *  com o título da página. Painel único de tabela não leva título (regra 40). */
  title?: ReactNode
  /** Orientação curta em texto miúdo apagado, logo acima da toolbar — para o que o usuário
   *  precisa saber antes de ler a lista. Não repete o título. */
  subtitle?: ReactNode
  /** Paginação controlada — normalmente resolvida no servidor. Omita só em tabela pequena e fechada
   *  (poucos itens conhecidos, sem crescimento). */
  pagination?: TablePanelPagination
  /** Ações do cabeçalho do painel (lado direito, na linha do título) — filtros de escopo e
   *  utilitários do painel como um todo, ex.: toggle "Só ociosas" + "Recuperar ociosas".
   *  Ações de linha ou de exportação ficam na toolbar da tabela. */
  actions?: ReactNode
}

/**
 * O painel de tabela canônico dos produtos NeoFlip (regra 40): cartão sem cabeçalho redundante,
 * a barra de ferramentas vive dentro da tabela (busca à esquerda, chips, ações no fim) e a
 * paginação fecha o painel. Toda tabela operacional usa este componente — não monte Card +
 * DataTable + Pagination à mão: a composição à mão é o que gera painéis divergentes.
 *
 * A ordem das ações da toolbar é contrato: Exportar e utilitários antes, ação primária por último,
 * e utilitários de mesma natureza com a mesma variante.
 */
export function TablePanel<Row>({ title, subtitle, pagination, actions, ...table }: TablePanelProps<Row>) {
  return (
    <Card title={title} action={actions}>
      {subtitle ? <p className="nf-table-panel__subtitle">{subtitle}</p> : null}
      <DataTable<Row> {...table} />
      {pagination ? <Pagination {...pagination} /> : null}
    </Card>
  )
}
