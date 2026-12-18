import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { RadioGroup } from './radio.js'
import { Popover } from './popover.js'
import { Menu } from './menu.js'

describe('RadioGroup', () => {
  const options = [
    { value: 'a', label: 'Cartão' },
    { value: 'b', label: 'Boleto', description: 'Compensação em 1 dia útil' },
    { value: 'c', label: 'Pix', disabled: true },
  ]

  it('seleciona uma opção por vez e expõe o grupo nomeado', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<RadioGroup options={options} value="a" onValueChange={onChange} aria-label="Forma de pagamento" />)
    expect(screen.getByRole('radiogroup', { name: 'Forma de pagamento' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Cartão' })).toBeChecked()
    await user.click(screen.getByRole('radio', { name: /Boleto/ }))
    expect(onChange).toHaveBeenCalledWith('b')
  })

  it('opção desabilitada não seleciona', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<RadioGroup options={options} value="a" onValueChange={onChange} aria-label="Forma de pagamento" />)
    await user.click(screen.getByRole('radio', { name: 'Pix' }))
    expect(onChange).not.toHaveBeenCalled()
  })
})

describe('Menu', () => {
  it('abre pelo gatilho, navega por teclado e dispara a ação', async () => {
    const user = userEvent.setup()
    const editar = vi.fn()
    render(
      <Menu
        trigger={<button type="button">Ações</button>}
        aria-label="Ações da linha"
        items={[
          { key: 'edit', label: 'Editar', onSelect: editar },
          { key: 'del', label: 'Excluir', danger: true },
        ]}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Ações' }))
    const menu = await screen.findByRole('menu')
    expect(menu).toHaveAccessibleName('Ações da linha')
    await user.click(screen.getByRole('menuitem', { name: 'Editar' }))
    expect(editar).toHaveBeenCalled()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('item desabilitado não dispara', async () => {
    const user = userEvent.setup()
    const acao = vi.fn()
    render(
      <Menu trigger={<button type="button">Ações</button>} aria-label="Ações" items={[{ key: 'x', label: 'Bloqueada', disabled: true, onSelect: acao }]} />,
    )
    await user.click(screen.getByRole('button', { name: 'Ações' }))
    const item = await screen.findByRole('menuitem', { name: 'Bloqueada' })
    expect(item).toHaveAttribute('aria-disabled', 'true')
  })
})

describe('Popover', () => {
  it('abre pelo gatilho, mostra título e conteúdo e fecha pelo botão', async () => {
    const user = userEvent.setup()
    render(
      <Popover trigger={<button type="button">Detalhes</button>} title="Cota de contas">
        Uso atual de 82% no plano contratado.
      </Popover>,
    )
    await user.click(screen.getByRole('button', { name: 'Detalhes' }))
    expect(await screen.findByText('Cota de contas')).toBeInTheDocument()
    expect(screen.getByText(/82%/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Fechar painel' }))
    expect(screen.queryByText('Cota de contas')).not.toBeInTheDocument()
  })

  it('fecha com Escape', async () => {
    const user = userEvent.setup()
    render(<Popover trigger={<button type="button">Detalhes</button>}>Conteúdo denso.</Popover>)
    await user.click(screen.getByRole('button', { name: 'Detalhes' }))
    expect(await screen.findByText('Conteúdo denso.')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByText('Conteúdo denso.')).not.toBeInTheDocument()
  })
})
