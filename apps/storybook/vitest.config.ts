// Testes de story no CI: roda as stories (incluindo play functions) e o axe do addon-a11y
// em navegador real (Chromium via Playwright), pelo addon-vitest oficial do Storybook 11.
import { defineConfig } from 'vitest/config'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { fileURLToPath } from 'node:url'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  plugins: [
    storybookTest({
      configDir: fileURLToPath(new URL('./.storybook', import.meta.url)),
    }),
  ],
  test: {
    name: 'storybook',
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
    testTimeout: 30000,
  },
})
