import type { StorybookConfig } from '@storybook/web-components-vite';
import { defaultClientConditions } from 'vite'
import wasm from 'vite-plugin-wasm'

const config: StorybookConfig = {
  "stories": [
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "framework": {
    "name": "@storybook/web-components-vite",
    "options": {}
  },
  /*lib is served so a built storybook can load the editor window's bundle; `storybook dev` builds that one from source instead, see middleware.js*/
  staticDirs: [{ from: '../samples', to: '/samples' }, { from: '../lib', to: '/lib' }],
  viteFinal(config) {
    /*Resolve the @mmr/* modules to their TypeScript source rather than their built dist. Setting
    conditions replaces vite's defaults, so they are spread back in.*/
    const conditions = ['source', ...defaultClientConditions]

    config.resolve = { ...(config.resolve ?? {}), conditions }
    /*wasm-pack's bundler target imports the .wasm as a module, which vite cannot resolve on its own*/
    config.plugins = [...(config.plugins ?? []), wasm()]

    /*vite 8 minifies css with lightningcss, which rejects a `:state()` after `::part()`, as mmr.default.css writes them*/
    config.build = { ...(config.build ?? {}), cssMinify: 'esbuild' }

    return config
  },
};
export default config;

