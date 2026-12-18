import type { Preview } from '@storybook/react-vite'
import '../../../packages/tokens/dist/tokens.css'
import '../../../packages/ui/src/styles.css'
import '../../../packages/charts/src/styles.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Tema',
      toolbar: {
        title: 'Tema',
        icon: 'paintbrush',
        items: [
          { value: 'auto', title: 'Automático' },
          { value: 'light', title: 'Claro' },
          { value: 'dark', title: 'Escuro' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'auto' },
  decorators: [
    (Story, ctx) => {
      const t = ctx.globals.theme as string
      const root = document.documentElement
      if (t === 'auto') root.removeAttribute('data-theme')
      else root.setAttribute('data-theme', t)
      return Story()
    },
  ],
  parameters: {
    layout: 'centered',
    backgrounds: { disabled: true },
    // O fundo vem dos tokens; as histórias herdam bg e texto do tema.
    a11y: { test: "error" }, // violação de acessibilidade falha o teste de story no CI
  },
}
export default preview
