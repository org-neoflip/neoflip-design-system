import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { ThemeSwitch, type ThemePreference } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `ThemeSwitch: seleção de tema Automático/Claro/Escuro em ícones (radio por baixo).

**Use:** dentro do ProfileMenu ou da barra de configurações.

**Não use:** como controle de outra coisa — é específico de tema.`,
      },
    },
  }, title: 'ThemeSwitch', component: ThemeSwitch, args: { value: 'auto', onValueChange: () => {}, 'aria-label': 'Tema' } } satisfies Meta<typeof ThemeSwitch>
export default meta
type S = StoryObj<typeof meta>

export const Padrao: S = {
  render: () => {
    const [v, setV] = useState<ThemePreference>('auto')
    return <ThemeSwitch aria-label="Tema" value={v} onValueChange={setV} />
  },
}
