import type { StorybookConfig } from '@storybook/web-components-vite';
import { storybookVite } from '@mmr/story-tools/vite-final';
import { rpgStories } from '#pack/storybook-stories';

const config: StorybookConfig = {
  stories: async () => [
    '../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    ...await rpgStories(),
  ],
  "framework": {
    "name": "@storybook/web-components-vite",
    "options": {}
  },
  /*lib is served so a built storybook can load the editor window's bundle; `storybook dev` builds that one from source instead, see middleware.js*/
  staticDirs: [{ from: '../samples', to: '/samples' }, { from: '../lib', to: '/lib' }],
  viteFinal: storybookVite({ cssMinify: true, wasm: true }),
};
export default config;

