import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@org-neoflip/ui'

const meta = { title: 'Badge', component: Badge, args: { children: 'Aprovado' } } satisfies Meta<typeof Badge>
export default meta
type S = StoryObj<typeof meta>

export const Conforme: S = { args: { status: 'ok', children: 'Aprovado' } }
export const Atencao: S = { args: { status: 'warn', children: 'Atenção' } }
export const Critico: S = { args: { status: 'err', children: 'Crítico' } }
export const Informacao: S = { args: { status: 'info', children: 'Em análise' } }
export const Neutro: S = { args: { status: 'neutral', children: 'Rascunho' } }
