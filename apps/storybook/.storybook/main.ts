import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'

const ui = (p: string) => fileURLToPath(new URL(`../../../packages/ui/src/${p}`, import.meta.url))
const charts = (p: string) => fileURLToPath(new URL(`../../../packages/charts/src/${p}`, import.meta.url))

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs', '@storybook/addon-vitest'],
  docs: { autodocs: 'tag' },
  framework: { name: '@storybook/react-vite', options: {} },
  typescript: { reactDocgen: 'react-docgen' }, // TypeScript 7 (nativo) não expõe a API de compilador que o react-docgen-typescript usa; o babel-based funciona sem ela.
  core: { disableTelemetry: true },
  viteFinal: (cfg) => {
    // Em desenvolvimento as histórias leem o código-fonte de ui e charts, sem precisar do build.
    cfg.resolve = { ...cfg.resolve, alias: { ...(cfg.resolve?.alias as object), '@org-neoflip/ui': ui('index.ts'), '@org-neoflip/charts': charts('index.ts') } }
    return cfg
  },
}
export default config
