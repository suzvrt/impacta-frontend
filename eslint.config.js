// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import eslint from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import designSystemRules from './eslint-rules/index.js';

export default [{
  ignores: ['dist/**/*'],
  files: ['**/*.{js,jsx,ts,tsx}'],
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true,
      },
    },
    globals: {
      window: 'readonly',
      document: 'readonly',
      console: 'readonly',
      process: 'readonly',
      setTimeout: 'readonly',
      clearTimeout: 'readonly',
      setImmediate: 'readonly',
      MessageChannel: 'readonly',
      AbortController: 'readonly',
      performance: 'readonly',
      MutationObserver: 'readonly',
      Node: 'readonly',
      MouseEvent: 'readonly',
      fetch: 'readonly',
      reportError: 'readonly',
      __REACT_DEVTOOLS_GLOBAL_HOOK__: 'readonly',
      module: 'readonly',
    },
  },
  plugins: {
    '@typescript-eslint': tseslint,
    'design-system': designSystemRules,
  },
  rules: {
    ...eslint.configs.recommended.rules,
    ...tseslint.configs.recommended.rules,
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'no-unused-expressions': 'off',
    '@typescript-eslint/no-unused-expressions': ['error', { 
      allowShortCircuit: true, 
      allowTernary: true,
      allowTaggedTemplates: true,
    }],
    'no-empty': ['error', { allowEmptyCatch: true }],
    'no-constant-condition': ['error', { checkLoops: false }],
    'no-prototype-builtins': 'off',
    'no-control-regex': 'off',
    'no-misleading-character-class': 'off',
    'getter-return': 'off',
    'valid-typeof': 'off',
    'no-fallthrough': 'off',
    'no-cond-assign': ['error', 'except-parens'],
    'no-undef': 'off', // TypeScript handles this
    
    // Design System Rules
    'design-system/no-hardcoded-styles': ['warn', {
      allowedColors: [
        '#12130F', '#5B9279', '#8FCB9B', '#EAE6E5', '#8F8073', // impacta palette
        '#ffffff', '#000000', '#fff', '#000', 
        'transparent', 'currentColor', 'inherit'
      ],
      allowedSpacing: ['0', '1px', '2px', '100%', '50%', 'auto', 'inherit'],
      skipDesignSystemCheck: false
    }],
    'design-system/prefer-design-system': ['warn', {
      enforceComponents: ['button', 'input', 'textarea', 'select'],
      allowedExceptions: ['sr-only', 'visually-hidden', 'absolute', 'relative', 'fixed', 'static'],
      strictMode: false
    }],
  },
}, ...storybook.configs["flat/recommended"]]; 