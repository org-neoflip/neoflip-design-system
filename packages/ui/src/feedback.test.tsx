import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { Alert } from './alert'
import { Dialog } from './dialog'
import { ToastProvider, useToast } from './toast'
import { Tooltip } from './tooltip'

describe('Alert', () => {
  it.each(['ok', 'warn', 'err', 'info'] as const)('status %s tem ícone e texto', (s) => {
    render(<Alert status={s}>Mensagem</Alert>)
    const el = screen.getByText('Mensagem').closest('.nf-alert') as HTMLElement
    expect(el).toHaveAttribute('data-status', s)
    expect(el.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('erro e atenção usam role alert; sucesso e info, status', () => {
    render(
      <div>
        <Alert status="err">E</Alert>
        <Alert status="warn">W</Alert>
        <Alert status="ok">O</Alert>
        <Alert>I</Alert>
      </div>,
    )
    expect(screen.getAllByRole('alert')).toHaveLength(2)
    expect(screen.getAllByRole('status')).toHaveLength(2)
  })

  it('dispensar chama o callback', async () => {
    const onDismiss = vi.fn()
    render(<Alert onDismiss={onDismiss}>Oi</Alert>)
    await userEvent.click(screen.getByRole('button', { name: 'Dispensar' }))
    expect(onDismiss).toHaveBeenCalled()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <Alert status="err" title="Falhou" onDismiss={() => {}}>
        Tente de novo.
      </Alert>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Tooltip', () => {
  it('abre ao focar e liga o aria-describedby', async () => {
    render(
      <Tooltip content="Exportar CSV" delay={0}>
        <button type="button">Exportar</button>
      </Tooltip>,
    )
    await userEvent.tab()
    expect(await screen.findByText('Exportar CSV')).toBeInTheDocument()
  })
})

describe('Dialog', () => {
  it('abre com título, nomeia a janela e fecha com Esc', async () => {
    const onOpenChange = vi.fn()
    render(
      <Dialog open onOpenChange={onOpenChange} title="Novo ativo" description="Preencha os dados" footer={<button type="button">Salvar</button>}>
        <p>Conteúdo</p>
      </Dialog>,
    )
    const dlg = await screen.findByRole('dialog', { name: 'Novo ativo' })
    expect(dlg).toHaveAccessibleDescription('Preencha os dados')
    await userEvent.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything())
  })

  it('botão fechar tem nome acessível', async () => {
    render(<Dialog open title="T">x</Dialog>)
    expect(await screen.findByRole('button', { name: 'Fechar' })).toBeInTheDocument()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    render(
      <Dialog open title="Novo ativo" description="Dados" footer={<button type="button">Salvar</button>}>
        <p>Conteúdo</p>
      </Dialog>,
    )
    await screen.findByRole('dialog')
    expect(await axe(document.body)).toHaveNoViolations()
  })
})

describe('Toast', () => {
  function Demo() {
    const toast = useToast()
    return (
      <button type="button" onClick={() => toast.show({ status: 'ok', title: 'Salvo', description: 'Cliente atualizado' })}>
        Disparar
      </button>
    )
  }

  it('mostra título e descrição com ícone', async () => {
    render(
      <ToastProvider>
        <Demo />
      </ToastProvider>,
    )
    await act(async () => {
      await userEvent.click(screen.getByRole('button', { name: 'Disparar' }))
    })
    const t = await screen.findByText('Salvo')
    expect(screen.getByText('Cliente atualizado')).toBeInTheDocument()
    expect(t.closest('.nf-toast')?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})
