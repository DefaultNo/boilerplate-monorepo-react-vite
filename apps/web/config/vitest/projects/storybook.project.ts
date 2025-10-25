import path from 'path'
import { ViteUserConfig } from "vitest/config"
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'

export function createStorybookProject(): ViteUserConfig {
  return {
    plugins: [
      storybookTest({
        configDir: path.resolve(process.cwd(), '.storybook'),
        storybookScript: 'yarn storybook --ci',
      })
    ],
    test: {
      name: 'storybook',
      browser: {
        enabled: true,
        provider: 'playwright',
        headless: true,
        instances: [
          { browser: 'chromium' }
        ],
      },
      setupFiles: ['./.storybook/vitest.setup.ts'],
    },
  }
}
