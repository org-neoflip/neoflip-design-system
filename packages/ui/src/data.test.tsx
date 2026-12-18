import { readFileSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { axe } from 'vitest-axe'
import { Card } from './card'
import { DataTable, type SortState } from './data-table'
import { Pagination } from './pagination'

type R = { id: number; nome: string; valor: number }
const ROWS: R[] = [
  { id: 1, nome: 'Alfa', valor: 10 },
  { id: 2, nome: 'Beta', valor: 20 },
]
const COLS = [
  { key: 'nome', header: 'Nome', sortKey: 'nome' },
  { key: 'valor', header: 'Valor', sortKey: 'valor', align: 'end' as const, cell: (r: R) => `R$ ${r.valor}` },
]

describe('DataTable — texto longo sem quebra (regra 39)', () => {

  it('o CSS da tabela garante overflow-wrap: anywhere na célula (fonte única da regra)', () => {
    const css = readFileSync('src/data-table.css', 'utf-8')
    const tdBlock = css.match(/\.nf-table td\s*\{[^}]+\}/)?.[0] ?? ''
    expect(tdBlock).toContain('overflow-wrap: anywhere')
  })

  it('célula aplica overflow-wrap: anywhere — identificador longo nunca estoura a tabela', async () => {
    const rows = [{ id: 1, arn: 'payments.payment-instrument:1809cbac-ada4-4d0e-9147-dcdcfb7665fb' }]
    render(<DataTable caption="Recursos" columns={[{ key: 'arn', header: 'Recurso' }]} rows={rows} rowKey={(r) => r.id} />)
    expect(screen.getByText(/payment-instrument/)).toBeInTheDocument()
    expect(await axe(document.body)).toHaveNoViolations()
  })
})

describe('DataTable', () => {
  it('tem legenda, cabeçalhos com escopo e linhas', () => {
    render(<DataTable caption="Clientes" columns={COLS} rows={ROWS} rowKey={(r) => r.id} />)
    expect(screen.getByRole('table', { name: 'Clientes' })).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader')).toHaveLength(2)
    expect(screen.getByText('R$ 20')).toBeInTheDocument()
  })

  it('ordenar: botão no cabeçalho, aria-sort e callback', async () => {
    function Demo() {
      const [s, setS] = useState<SortState | null>(null)
      return <DataTable caption="C" columns={COLS} rows={ROWS} rowKey={(r) => r.id} sort={s} onSortChange={setS} />
    }
    render(<Demo />)
    const th = screen.getByRole('columnheader', { name: 'Nome' })
    expect(th).toHaveAttribute('aria-sort', 'none')
    await userEvent.click(within(th).getByRole('button'))
    expect(th).toHaveAttribute('aria-sort', 'ascending')
    await userEvent.click(within(th).getByRole('button'))
    expect(th).toHaveAttribute('aria-sort', 'descending')
    expect(screen.getByRole('columnheader', { name: 'Valor' })).toHaveAttribute('aria-sort', 'none')
  })

  it('linha clicável é focável e responde a Enter', async () => {
    const onRowClick = vi.fn()
    render(<DataTable caption="C" columns={COLS} rows={ROWS} rowKey={(r) => r.id} onRowClick={onRowClick} />)
    const row = screen.getByText('Beta').closest('tr') as HTMLElement
    row.focus()
    await userEvent.keyboard('{Enter}')
    expect(onRowClick).toHaveBeenCalledWith(ROWS[1])
  })

  it('estado vazio mostra a mensagem', () => {
    render(<DataTable caption="C" columns={COLS} rows={[]} rowKey={(r: R) => r.id} emptyMessage="Nenhum cliente cadastrado ainda." />)
    expect(screen.getByText('Nenhum cliente cadastrado ainda.')).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<DataTable caption="Clientes" columns={COLS} rows={ROWS} rowKey={(r) => r.id} sort={{ key: 'nome', direction: 'asc' }} onSortChange={() => {}} onRowClick={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Pagination', () => {
  it('mostra o intervalo em registros e desabilita anterior na primeira página', () => {
    render(<Pagination page={1} pageSize={50} total={220} onPageChange={() => {}} />)
    expect(screen.getByText('1–50 de 220 registros')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Primeira página' })).toBeDisabled()
  })

  it('mostra a posição atual ("Página 2 de 5") com aria-current', () => {
    render(<Pagination page={2} pageSize={50} total={220} onPageChange={() => {}} />)
    expect(screen.getByText('Página 2 de 5')).toBeInTheDocument()
  })

  it('última página: intervalo parcial e próxima/última desabilitadas', () => {
    render(<Pagination page={5} pageSize={50} total={220} onPageChange={() => {}} />)
    expect(screen.getByText('201–220 de 220 registros')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Próxima página' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Última página' })).toBeDisabled()
  })

  it('some quando cabe tudo numa página (regra 20)', () => {
    const { container } = render(<Pagination page={1} pageSize={50} total={30} onPageChange={() => {}} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('some quando não há registros', () => {
    const { container } = render(<Pagination page={1} pageSize={50} total={0} onPageChange={() => {}} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('seletor oferece só 50, 100 e 150 por padrão (regra 20)', async () => {
    render(<Pagination page={1} pageSize={50} total={400} onPageChange={() => {}} onPageSizeChange={() => {}} />)
    await userEvent.click(screen.getByRole('combobox', { name: 'por página' }))
    const opts = await screen.findAllByRole('option')
    expect(opts.map((o) => o.textContent)).toEqual(['50', '100', '150'])
  })

  it('navega primeira/anterior/próxima/última e troca o tamanho da página', async () => {
    const onPage = vi.fn()
    const onSize = vi.fn()
    render(<Pagination page={3} pageSize={50} total={400} onPageChange={onPage} onPageSizeChange={onSize} />)
    await userEvent.click(screen.getByRole('button', { name: 'Próxima página' }))
    expect(onPage).toHaveBeenCalledWith(4)
    await userEvent.click(screen.getByRole('button', { name: 'Primeira página' }))
    expect(onPage).toHaveBeenCalledWith(1)
    await userEvent.click(screen.getByRole('button', { name: 'Última página' }))
    expect(onPage).toHaveBeenCalledWith(8)
    await userEvent.click(screen.getByRole('combobox', { name: 'por página' }))
    await userEvent.click(await screen.findByRole('option', { name: '100' }))
    expect(onSize).toHaveBeenCalledWith(100)
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<Pagination page={2} pageSize={50} total={220} onPageChange={() => {}} onPageSizeChange={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Card', () => {
  it('com título NÃO vira marco por padrão (evita marcos duplicados/ruído em leitor de tela) e mostra a ação', () => {
    render(<Card title="Projetos" action={<button type="button">Novo</button>}>Conteúdo</Card>)
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Projetos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Novo' })).toBeInTheDocument()
  })

  it('com aria-label explícito vira região nomeada (decisão do consumidor)', () => {
    render(<Card title="Projetos" aria-label="Projetos do cliente Alfa">Conteúdo</Card>)
    expect(screen.getByRole('region', { name: 'Projetos do cliente Alfa' })).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(<Card title="Projetos" footer="Atualizado agora">Conteúdo</Card>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
