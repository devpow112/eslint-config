import { defineConfig } from 'eslint/config';
import { nodeConfigs } from './node.js';
import pluginChaiFriendly from 'eslint-plugin-chai-friendly';
import pluginMocha from 'eslint-plugin-mocha';

export const testMochaConfigs = defineConfig([
  ...nodeConfigs,
  {
    files: ['test/**/*.js'],
    extends: [
      pluginMocha.configs.recommended,
      pluginChaiFriendly.configs.recommendedFlat
    ],
    rules: {
      'mocha/no-mocha-arrows': 'off',
      'mocha/no-identical-title': 'error',
      'chai-friendly/no-unused-expressions': 'error'
    }
  }
]);
