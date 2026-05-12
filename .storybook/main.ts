

import type { StorybookConfig } from '@storybook/vue3-vite'
import vueDevTools from 'vite-plugin-vue-devtools'


const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding",
    '@storybook/addon-themes',
  ],
  "framework": "@storybook/vue3-vite",
  async viteFinal(config) {
    config.plugins = config.plugins || []
    // Solo lo agregamos si no estamos en build de producción
    if (process.env.NODE_ENV !== 'production') {
      config.plugins.push(vueDevTools())
    }
    return config
  },
};
export default config;