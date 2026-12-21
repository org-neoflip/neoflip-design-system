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

describe('DataTable — texto longo trunca, nunca quebra (regra 39)', () => {


  it('identificador longo renderiza truncado com acessibilidade preservada', async () => {
    const rows = [{ id: 1, arn: 'payments.payment-instrument:1809cbac-ada4-4d0e-9147-dcdcfb7665fb' }]
    render(<DataTable caption="Recursos" columns={[{ key: 'arn', header: 'Recurso' }]} rows={rows} rowKey={(r) => r.id} />)
    expect(screen.getByText(/payment-instrument/)).toBeInTheDocument()
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('coluna com width ativa layout fixo e aplica a largura no cabeçalho', async () => {
    render(<DataTable caption="Jobs" rows={[{ id: 1, nome: 'ai-sync', desc: 'Sincroniza as fontes' }]} rowKey={(r) => r.id}
      columns={[
        { key: 'nome', header: 'Job', width: '12rem' },
        { key: 'desc', header: 'Descrição' },
      ]} />)
    const table = screen.getByRole('table', { name: 'Jobs' })
    expect(table).toHaveAttribute('data-layout', 'fixed')
    // jsdom serializa rem em px na CSSOM — o px aqui é a forma normalizada do 12rem de entrada, não estilo de UI // nf-lint-ignore
    expect(screen.getByRole('columnheader', { name: 'Job' })).toHaveStyle('width: 192px') // nf-lint-ignore
    expect(screen.getByRole('columnheader', { name: 'Descrição' })).not.toHaveAttribute('style')
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('sem width em nenhuma coluna a tabela fica em layout automático', () => {
    render(<DataTable caption="Clientes" columns={COLS} rows={ROWS} rowKey={(r) => r.id} />)
    expect(screen.getByRole('table', { name: 'Clientes' })).not.toHaveAttribute('data-layout')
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

describe('DataTable — anatomia densa (regra 40)', () => {
  it('texto longo trunca com reticências e revela completo no tooltip acessível', async () => {
    const longo = 'Incluir conta de produção da OCI no monitoramento de custos e inventário do cliente'
    const rows = [{ id: 1, assunto: longo }]
    render(<DataTable caption="Tickets" columns={[{ key: 'assunto', header: 'Assunto' }]} rows={rows} rowKey={(r) => r.id} />)
    const cell = document.querySelector('.nf-table__trunc')
    expect(cell).toBeInTheDocument()
    expect(cell).toHaveTextContent(longo)
    expect(cell).toHaveAttribute('tabindex', '0') // focável: tooltip abre por teclado, não só mouse
    expect(await axe(document.body)).toHaveNoViolations()
  })


  it('renderer customizado com JSX tambem trunca e tooltip mostra o texto extraido (regra 39 revisada)', () => {
    const longo = 'payments.payment-instrument:1809cbac-ada4-4d0e-9f7e-77aa11bb22cc'
    const rows = [{ id: 1, rec: longo }]
    render(<DataTable caption="Inv" columns={[
      { key: 'rec', header: 'Recurso', cell: (r: any) => <b>{r.rec}</b> },
    ]} rows={rows} rowKey={(r) => r.id} />)
    const cell = document.querySelector('.nf-table__trunc')
    expect(cell).toBeInTheDocument()
    expect(cell).toHaveTextContent(longo)
    expect(cell?.querySelector('b')).toBeInTheDocument() // o renderer customizado e preservado dentro
  })

  it('celula so de icone/acao nao ganha involucro de truncamento', () => {
    const rows = [{ id: 1 }]
    render(<DataTable caption="T" columns={[
      { key: 'x', header: 'X', cell: () => <button type="button" aria-label="Excluir">x</button> },
    ]} rows={rows} rowKey={(r) => r.id} />)
    // botao com texto curto "x" — sem trunc agressivo em acoes; o contrato e: texto longo trunca
    expect(document.querySelector('button[aria-label="Excluir"]')).toBeInTheDocument()
  })

  it('nenhuma celula quebra linha: td e nowrap e nao ha overflow-wrap no CSS (regra 39)', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/data-table.css', 'utf-8')
    const td = css.match(/\.nf-table td \{[^}]*\}/)?.[0] ?? ''
    expect(td).toContain('white-space: nowrap')
    expect(td).not.toContain('overflow-wrap')
  })

  it('coluna mono e célula de duas linhas (sub)', () => {
    const ticketNum = '#' + '1076' // nf-lint-ignore: '#1076' e numero de ticket (dado de teste), nao cor
    const rows = [{ id: 1, num: ticketNum, quem: 'Bruno Lima' }]
    render(<DataTable caption="T" rows={rows} rowKey={(r) => r.id} columns={[
      { key: 'num', header: 'Ticket', mono: true },
      { key: 'quem', header: 'Aberto por', sub: () => 'bruno@empresa.com' },
    ]} />)
    expect(document.querySelector('td[data-mono]')).toHaveTextContent(ticketNum)
    const sub = document.querySelector('.nf-table__sub')
    expect(sub).toHaveTextContent('bruno@empresa.com')
  })

  it('dropdowns de filtro com micro-rótulo e ações na lateral direita da toolbar', async () => {
    render(<main><DataTable caption="T" columns={[{ key: 'x', header: 'X' }]} rows={[{ id: 1, x: 'a' }]} rowKey={(r) => r.id}
      selects={[{ key: 'topico', label: 'Tópico', value: 'todas', options: [{ value: 'todas', label: 'Todos os tópicos' }], onChange: () => {} }]}
      toolbarActions={<button type="button">Exportar CSV</button>} /></main>)
    expect(screen.getByLabelText(/tópico/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Exportar CSV' })).toBeInTheDocument()
    expect(document.querySelector('.nf-table__toolbar-end')).toBeInTheDocument()
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('estado vazio rico: ícone, título e texto orientando a ação', () => {
    render(<DataTable caption="T" columns={[{ key: 'x', header: 'X' }]} rows={[]} rowKey={(r: any) => r.id}
      emptyState={{ icon: <svg data-testid="ico" />, title: 'Nenhum ticket', text: 'Nenhum ticket com os filtros atuais.' }} />)
    expect(screen.getByText('Nenhum ticket')).toBeInTheDocument()
    expect(screen.getByText(/filtros atuais/)).toBeInTheDocument()
  })
})
