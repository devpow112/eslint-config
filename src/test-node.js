import { defineConfig } from 'eslint/config';
import { nodeConfigs } from './node.js';

export const testNodeConfigs = defineConfig([
  ...nodeConfigs
]);
