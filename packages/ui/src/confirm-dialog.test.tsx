import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { useState } from 'react'
import { ConfirmDialog } from './confirm-dialog'

function Harness({ onConfirm = vi.fn() }: { onConfirm?: () => void | Promise<void> }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Abrir</button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Excluir cliente?"
        description="O cliente Alpha e os vínculos dele serão removidos. Essa ação não pode ser desfeita."
        onConfirm={onConfirm}
      />
    </>
  )
}

describe('ConfirmDialog', () => {
  it('abre com role alertdialog nomeado pelo título', async () => {
    render(<Harness />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    expect(await screen.findByRole('alertdialog', { name: 'Excluir cliente?' })).toBeInTheDocument()
    expect(screen.getByText(/não pode ser desfeita/)).toBeInTheDocument()
  })

  it('confirmar chama onConfirm e fecha; cancelar não chama', async () => {
    const onConfirm = vi.fn()
    render(<Harness onConfirm={onConfirm} />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Excluir' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('cancelar fecha sem confirmar', async () => {
    const onConfirm = vi.fn()
    render(<Harness onConfirm={onConfirm} />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Cancelar' }))
    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('foco inicial fica no Cancelar (nunca na ação destrutiva)', async () => {
    render(<Harness />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    expect(await screen.findByRole('button', { name: 'Cancelar' })).toHaveFocus()
  })

  it('enquanto a confirmação assíncrona corre, os botões ficam bloqueados', async () => {
    let release!: () => void
    const onConfirm = vi.fn(() => new Promise<void>((r) => { release = r }))
    render(<Harness onConfirm={onConfirm} />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Excluir' }))
    expect(screen.getByRole('button', { name: /Excluir/ })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('button', { name: 'Cancelar' })).toBeDisabled()
    release()
  })

  it('sem violações de acessibilidade (axe)', async () => {
    const { container } = render(
      <ConfirmDialog open onOpenChange={() => {}} title="Excluir cliente?" description="Ação irreversível." onConfirm={() => {}} />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
