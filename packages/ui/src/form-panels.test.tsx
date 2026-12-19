import { render, screen } from '@testing-library/react'
import { Dialog } from './dialog.js'
import { Drawer } from './drawer.js'
import { FormSection } from './form-section.js'

describe('painéis de formulário', () => {
  it('Dialog form agrupa título e descrição no cabeçalho e mostra a legenda de obrigatórios', () => {
    render(<Dialog open variant="form" title="Novo ativo" description="Preencha os dados" requiredNote footer={<button>Salvar</button>}><p>campos</p></Dialog>)
    const head = screen.getByText('Novo ativo').closest('.nf-dialog__head')
    expect(head?.contains(screen.getByText('Preencha os dados'))).toBe(true)
    expect(screen.getByText('* campos obrigatórios')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Salvar' })).toBeTruthy()
  })

  it('Dialog form aceita footerStart e não mostra legenda sem requiredNote', () => {
    render(<Dialog open variant="form" title="Editar" footerStart={<button>Excluir</button>} footer={<button>Salvar</button>}>x</Dialog>)
    expect(screen.getByRole('button', { name: 'Excluir' })).toBeTruthy()
    expect(screen.queryByText('* campos obrigatórios')).toBeNull()
  })

  it('Dialog padrão mantém a descrição fora do cabeçalho', () => {
    render(<Dialog open title="Aviso" description="Detalhe">x</Dialog>)
    expect(screen.getByText('Aviso').closest('.nf-dialog__head')?.contains(screen.getByText('Detalhe'))).toBe(false)
  })

  it('Drawer mostra legenda e slot inicial do rodapé', () => {
    render(<Drawer open title="Novo" description="d" requiredNote footerStart={<button>Remover</button>} footer={<button>Salvar</button>}>x</Drawer>)
    expect(screen.getByText('* campos obrigatórios')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Remover' })).toBeTruthy()
  })

  it('FormSection rotula o grupo e define colunas', () => {
    const { container } = render(<FormSection title="Identificação" columns={2}><input aria-label="a" /></FormSection>)
    expect(screen.getByRole('heading', { name: 'Identificação' })).toBeTruthy()
    expect(container.querySelector('.nf-formsection__grid')?.getAttribute('data-columns')).toBe('2')
  })
})
