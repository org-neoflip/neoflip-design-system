import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { Button, Popover } from '../../../packages/ui/src/index'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Painel flutuante ancorado a um gatilho, para conteúdo denso sob demanda: detalhe de um item, explicação longa, mini formulário. Não use para dica curta de texto (use `InfoHint`/`Tooltip`) nem para lista de ações (use `Menu`).',
      },
    },
  },
  component: Popover,
  args: { trigger: <button type="button">Abrir</button>, children: null },
} satisfies Meta<typeof Popover>
export default meta
type Story = StoryObj<typeof meta>

export const Basico: Story = {
  render: () => (
    <Popover trigger={<Button>Detalhes da cota</Button>} title="Cota de contas">
      Uso atual de 82% no plano contratado. O plano sobe automaticamente de faixa no próximo ciclo se o uso passar de 100%.
    </Popover>
  ),
}

export const Interacao: Story = {
  render: () => (
    <Popover trigger={<Button>Detalhes da cota</Button>} title="Cota de contas">
      Uso atual de 82% no plano contratado.
    </Popover>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Detalhes da cota' }))
    const body = await within(document.body).findByText(/82%/)
    await expect(body).toBeInTheDocument()
    await userEvent.click(within(document.body).getByRole('button', { name: 'Fechar painel' }))
    await waitFor(() => expect(within(document.body).queryByText(/82%/)).not.toBeInTheDocument())
  },
}
