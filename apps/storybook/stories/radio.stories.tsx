import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import { RadioGroup } from '../../../packages/ui/src/index'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Grupo de opções exclusivas com bolinha e rótulo clicável. Use para poucas opções (2 a 5) que merecem ficar sempre visíveis, como forma de pagamento ou periodicidade. Não use para liga/desliga simples (use `Switch`) nem para listas longas (use `Select`).',
      },
    },
  },
  component: RadioGroup,
  args: {
    options: [
      { value: 'cartao', label: 'Cartão de crédito' },
      { value: 'boleto', label: 'Boleto' },
    ],
    value: 'cartao',
    onValueChange: () => {},
    'aria-label': 'Forma de pagamento',
  },
} satisfies Meta<typeof RadioGroup>
export default meta
type Story = StoryObj<typeof meta>

const PAGAMENTO = [
  { value: 'cartao', label: 'Cartão de crédito' },
  { value: 'boleto', label: 'Boleto', description: 'Compensação em 1 dia útil' },
  { value: 'pix', label: 'Pix' },
]

function Controlado(props: Parameters<typeof RadioGroup>[0]) {
  const [value, setValue] = useState(props.value)
  return <RadioGroup {...props} value={value} onValueChange={setValue} />
}

export const Horizontal: Story = {
  render: () => <Controlado options={PAGAMENTO} value="cartao" onValueChange={() => {}} aria-label="Forma de pagamento" />,
}

export const Vertical: Story = {
  render: () => <Controlado options={PAGAMENTO} value="boleto" onValueChange={() => {}} aria-label="Forma de pagamento" orientation="vertical" />,
}

export const ComDesabilitada: Story = {
  render: () => (
    <Controlado
      options={[...PAGAMENTO.slice(0, 2), { value: 'pix', label: 'Pix', disabled: true, description: 'Indisponível para este plano' }]}
      value="cartao"
      onValueChange={() => {}}
      aria-label="Forma de pagamento"
      orientation="vertical"
    />
  ),
}

export const Interacao: Story = {
  render: () => <Controlado options={PAGAMENTO} value="cartao" onValueChange={() => {}} aria-label="Forma de pagamento" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('radio', { name: /Boleto/ }))
    await expect(canvas.getByRole('radio', { name: /Boleto/ })).toBeChecked()
    await expect(canvas.getByRole('radio', { name: /Cartão/ })).not.toBeChecked()
  },
}
