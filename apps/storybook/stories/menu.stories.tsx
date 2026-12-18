import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Copy, Pencil, Trash2 } from 'lucide-react'
import { Button, Menu } from '../../../packages/ui/src/index'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Menu suspenso de ações — cada item dispara uma ação e o menu fecha. Use para ações de linha em tabelas e menus de contexto de um objeto. Não use para navegação entre páginas (use links/`Tabs`) nem para escolher um valor de formulário (use `Select` ou `RadioGroup`). Ação destrutiva usa `danger` e excluir sempre confirma (regra 22: `ConfirmDialog`).',
      },
    },
  },
  component: Menu,
  args: { trigger: <button type="button">Ações</button>, items: [], 'aria-label': 'Ações' },
} satisfies Meta<typeof Menu>
export default meta
type Story = StoryObj<typeof meta>

const ITEMS = [
  { key: 'edit', label: 'Editar', icon: <Pencil size={15} /> },
  { key: 'dup', label: 'Duplicar', icon: <Copy size={15} /> },
  { key: 'del', label: 'Excluir', icon: <Trash2 size={15} />, danger: true },
]

export const AcoesDeLinha: Story = {
  render: () => <Menu trigger={<Button>⋮ Ações</Button>} aria-label="Ações do registro" items={ITEMS} />,
}

export const ComDesabilitada: Story = {
  render: () => (
    <Menu
      trigger={<Button>⋮ Ações</Button>}
      aria-label="Ações do registro"
      items={[ITEMS[0], { key: 'dup', label: 'Duplicar', icon: <Copy size={15} />, disabled: true }, ITEMS[2]]}
    />
  ),
}

export const Interacao: Story = {
  render: () => <Menu trigger={<Button>⋮ Ações</Button>} aria-label="Ações do registro" items={ITEMS} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: '⋮ Ações' }))
    const menu = await within(document.body).findByRole('menu')
    await expect(menu).toHaveAccessibleName('Ações do registro')
    await userEvent.keyboard('{Escape}')
    await expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument()
  },
}
