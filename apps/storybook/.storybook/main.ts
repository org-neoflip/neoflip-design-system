import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'

const ui = (p: string) => fileURLToPath(new URL(`../../../packages/ui/src/${p}`, import.meta.url))

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal: (cfg) => {
    // Em desenvolvimento as histórias leem o código-fonte do @org-neoflip/ui, sem precisar do build.
    cfg.resolve = { ...cfg.resolve, alias: { ...(cfg.resolve?.alias as object), '@org-neoflip/ui': ui('index.ts') } }
    return cfg
  },
}
export default config
