import type { Meta, StoryObj } from '@storybook/react-vite'
import { Progress } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Progress: barra de progresso com rótulo e valor visíveis.

**Use:** para metas e aderência com denominador conhecido.

**Não use:** sem rótulo do que está sendo medido.`,
      },
    },
  }, title: 'Progress', component: Progress, args: { label: 'Aderência à ISO 27001', value: 75 }, decorators: [(S) => <div style={{ maxWidth: 360 }}><S /></div>] } satisfies Meta<typeof Progress>
export default meta
type S = StoryObj<typeof meta>

export const Padrao: S = {}
export const Conforme: S = { args: { tone: 'ok', value: 82 } }
export const Atencao: S = { args: { tone: 'warn', value: 55 } }
export const Critico: S = { args: { tone: 'err', value: 28 } }
export const ValorProprio: S = { args: { label: 'Controles implementados', value: 37, max: 93, formatValue: (v, _min, max) => `${v} de ${max}` } }
export const Indeterminado: S = { args: { label: 'Sincronizando conector', value: null } }
export const Compacto: S = { args: { label: 'Aderência', value: 60, tone: 'warn', compact: true } }
