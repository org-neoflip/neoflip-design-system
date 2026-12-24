import type { Meta, StoryObj } from '@storybook/react-vite'
import { Download, Pencil, Printer, Trash2 } from 'lucide-react'
import { Button } from '@org-neoflip/ui'

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Ação principal da interface. Variantes: \`primary\` (uma por tela), \`secondary\`, \`ghost\`, \`danger\` (ação destrutiva — com \`ConfirmDialog\`), \`success\`.

**Use:** \`loading\` durante ação assíncrona (trava o clique duplo); ícone à esquerda com \`aria-hidden\`.

**Não use:** mais de um primário por tela; \`danger\` sem confirmação (regra 22); link disfarçado de botão — para navegação use link.`,
      },
    },
  }, title: 'Button', component: Button, args: { children: 'Extrair arquivos e tokens' } } satisfies Meta<typeof Button>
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

export const AcoesDeLinha: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--nf-s2)', alignItems: 'center' }}>
      <Button variant="ghost" size="sm" icon={<Pencil size={16} aria-hidden="true" />} aria-label="Editar" />
      <Button variant="ghost" size="sm" tone="danger" icon={<Trash2 size={16} aria-hidden="true" />} aria-label="Excluir" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Padrão único de editar/excluir em linha, cartão e lista: botão `ghost` só de ícone, quadrado compacto, `aria-label` e `tone="danger"` na ação destrutiva. Em repouso os dois são discretos; o vermelho da exclusão aparece no hover.',
      },
    },
  },
}
