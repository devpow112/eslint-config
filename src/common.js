import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import pluginImport from 'eslint-plugin-import';
import pluginStylistic from '@stylistic/eslint-plugin';

export const commonConfigs = defineConfig([{
  linterOptions: {
    reportUnusedInlineConfigs: 'error',
    reportUnusedDisableDirectives: 'error'
  },
  plugins: {
    js,
    import: pluginImport,
    '@stylistic': pluginStylistic
  },
  extends: [
    'js/recommended'
  ],
  settings: {
    'import/resolver': {
      typescript: true
    }
  },
  rules: {
    ...pluginImport.flatConfigs.recommended.rules,
    'arrow-body-style': 'off',
    curly: ['error', 'all'],
    eqeqeq: ['error', 'always', { null: 'ignore' }],
    'no-shadow': ['error', { builtinGlobals: true, hoist: 'all' }],
    'no-duplicate-imports': 'error',
    'no-else-return': 'error',
    'no-underscore-dangle': 'off',
    'no-unused-expressions': 'error',
    'no-useless-concat': 'error',
    'no-useless-constructor': 'error',
    'no-useless-rename': 'error',
    'no-var': 'error',
    'object-shorthand': 'error',
    'prefer-arrow-callback': 'error',
    'prefer-const': 'error',
    'prefer-object-spread': 'error',
    'prefer-spread': 'error',
    'prefer-template': 'error',
    'sort-imports': ['error', { ignoreCase: true }],
    strict: ['error', 'never'],
    'import/extensions': ['error', 'always', { ignorePackages: true }],
    'import/namespace': ['error', { allowComputed: true }],
    'import/no-absolute-path': 'error',
    'import/no-duplicates': 'error',
    'import/no-named-as-default': 'error',
    'import/no-named-as-default-member': 'error',
    '@stylistic/arrow-parens': ['error', 'as-needed'],
    '@stylistic/arrow-spacing': 'error',
    '@stylistic/block-spacing': 'error',
    '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
    '@stylistic/comma-dangle': ['error', 'never'],
    '@stylistic/comma-spacing': ['error', { before: false, after: true }],
    '@stylistic/eol-last': 'error',
    '@stylistic/implicit-arrow-linebreak': 'off',
    '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
    '@stylistic/key-spacing': 'error',
    '@stylistic/keyword-spacing': 'error',
    '@stylistic/linebreak-style': ['error', 'unix'],
    '@stylistic/list-style': [
      'error',
      { overrides: { '()': 'off', '<>': 'off' } }
    ],
    '@stylistic/max-len': 'error',
    '@stylistic/newline-per-chained-call': 'off',
    '@stylistic/no-confusing-arrow': 'error',
    '@stylistic/no-multi-spaces': 'error',
    '@stylistic/no-multiple-empty-lines': [
      'error',
      { max: 1, maxEOF: 1, maxBOF: 0 }
    ],
    '@stylistic/no-trailing-spaces': 'error',
    '@stylistic/padded-blocks': ['error', 'never'],
    '@stylistic/quote-props': ['error', 'as-needed'],
    '@stylistic/quotes': [
      'error',
      'single',
      { allowTemplateLiterals: 'always' }
    ],
    '@stylistic/semi': ['error', 'always'],
    '@stylistic/semi-spacing': ['error', { before: false, after: true }],
    '@stylistic/space-before-blocks': 'error',
    '@stylistic/space-before-function-paren': [
      'error',
      { anonymous: 'never', named: 'never', asyncArrow: 'always' }
    ],
    '@stylistic/space-infix-ops': 'error',
    '@stylistic/spaced-comment': ['error', 'always']
  }
}]);
