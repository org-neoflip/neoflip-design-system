import type { Meta, StoryObj } from '@storybook/react-vite'
import { Download, Printer } from 'lucide-react'
import { Button } from '@org-neoflip/ui'

const meta = { title: 'Button', component: Button, args: { children: 'Extrair arquivos e tokens' } } satisfies Meta<typeof Button>
export default meta
type S = StoryObj<typeof meta>

export const Primario: S = { args: { variant: 'primary', icon: <Download size={16} aria-hidden="true" /> } }
export const Secundario: S = { args: { variant: 'secondary', children: 'Personalizar marca' } }
export const Ghost: S = { args: { variant: 'ghost', children: 'SVG' } }
export const Perigo: S = { args: { variant: 'danger', children: 'Excluir' } }
export const Sucesso: S = { args: { variant: 'success', children: 'Gerar PDF', icon: <Printer size={16} aria-hidden="true" /> } }
export const Carregando: S = { args: { variant: 'primary', loading: true, children: 'Extraindo' } }
export const Desabilitado: S = { args: { disabled: true, children: 'Desabilitado' } }
export const Tamanhos: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s3)', alignItems: 'center' }}>
      <Button variant="primary" size="sm">32 px</Button>
      <Button variant="primary" size="md">40 px</Button>
      <Button variant="primary" size="lg">48 px</Button>
    </div>
  ),
}
