import { fireEvent, render, screen } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { MatrixEditor, matrixKey } from './matrix-editor'

const ROWS = [
  { key: 'admin', label: 'Administrador' },
  { key: 'prof', label: 'Professor' },
]
const COLS = [
  { key: 'aluno', label: 'Aluno' },
  { key: 'sec', label: 'Secretaria' },
]

function setup(value = {}, onChange?: (r: string, c: string, v: boolean) => void) {
  return render(
    <MatrixEditor rows={ROWS} columns={COLS} value={value} onChange={onChange}
      rowCaption="Perfil de origem" caption="Regras de criação de conversas"
      cellLabel={(r, c) => `${r} pode enviar mensagens para ${c}`} />
  )
}

describe('MatrixEditor', () => {
  it('é tabela com cabeçalhos de linha e coluna (scope)', () => {
    setup()
    expect(screen.getByRole('columnheader', { name: 'Aluno' })).toBeInTheDocument()
    expect(screen.getByRole('rowheader', { name: 'Professor' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Perfil de origem' })).toBeInTheDocument()
  })

  it('cada chave tem nome acessível com a regra de negócio', () => {
    setup()
    expect(screen.getByRole('switch', { name: 'Administrador pode enviar mensagens para Aluno' })).toBeInTheDocument()
    expect(screen.getByRole('switch', { name: 'Professor pode enviar mensagens para Secretaria' })).toBeInTheDocument()
  })

  it('estado vem de value e o clique devolve linha, coluna e novo valor', () => {
    const changes: [string, string, boolean][] = []
    setup({ [matrixKey('admin', 'aluno')]: true }, (r, c, v) => changes.push([r, c, v]))
    expect(screen.getByRole('switch', { name: 'Administrador pode enviar mensagens para Aluno' })).toHaveAttribute('data-checked')
    const off = screen.getByRole('switch', { name: 'Professor pode enviar mensagens para Aluno' })
    expect(off).not.toHaveAttribute('data-checked')
    fireEvent.click(off)
    expect(changes).toEqual([['prof', 'aluno', true]])
  })

  it('sem onChange as chaves ficam desabilitadas', () => {
    setup()
    for (const sw of screen.getAllByRole('switch')) expect(sw).toHaveAttribute('data-disabled')
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = setup({ [matrixKey('admin', 'aluno')]: true, [matrixKey('prof', 'sec')]: true },
      () => undefined)
    expect(await axe(container)).toHaveNoViolations()
  })
})
