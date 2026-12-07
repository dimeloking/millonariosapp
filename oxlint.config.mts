import { defineConfig } from 'oxlint';
import core from 'ultracite/oxlint/core';
import next from 'ultracite/oxlint/next';
import react from 'ultracite/oxlint/react';

// Progressive migration (Ultracite docs): rules the legacy code still breaks, turned off after the presets so `ultracite check` passes. This is debt, not policy: turn them back on one at a time (remove the line, run `npm run lint:fix`, fix the rest).
const progressiveMigration = {
  'arrow-body-style': 'off',
  complexity: 'off',
  curly: 'off',
  eqeqeq: 'off',
  'import/consistent-type-specifier-style': 'off',
  'jsx-a11y/click-events-have-key-events': 'off',
  'jsx-a11y/control-has-associated-label': 'off',
  'jsx-a11y/label-has-associated-control': 'off',
  'jsx-a11y/no-static-element-interactions': 'off',
  'jsx-a11y/prefer-tag-over-role': 'off',
  'no-eq-null': 'off',
  'no-nested-ternary': 'off',
  'no-shadow': 'off',
  'no-use-before-define': 'off',
  'no-void': 'off',
  'prefer-template': 'off',
  'promise/always-return': 'off',
  'promise/catch-or-return': 'off',
  'promise/prefer-await-to-callbacks': 'off',
  'react/button-has-type': 'off',
  'react/jsx-no-constructed-context-values': 'off',
  'react/no-danger': 'off',
  'react/purity': 'off',
  'react/todo': 'off',
  'require-unicode-regexp': 'off',
  'typescript/array-type': 'off',
  'typescript/no-confusing-void-expression': 'off',
  'typescript/no-deprecated': 'off',
  'typescript/no-floating-promises': 'off',
  'typescript/no-unnecessary-boolean-literal-compare': 'off',
  'typescript/no-unnecessary-type-assertion': 'off',
  'typescript/no-unnecessary-type-conversion': 'off',
  'typescript/no-unsafe-argument': 'off',
  'typescript/no-unsafe-type-assertion': 'off',
  'typescript/promise-function-async': 'off',
  'typescript/restrict-template-expressions': 'off',
  'typescript/switch-exhaustiveness-check': 'off',
  'typescript/use-unknown-in-catch-callback-variable': 'off',
  'unicorn/catch-error-name': 'off',
  'unicorn/escape-case': 'off',
  'unicorn/no-array-reduce': 'off',
  'unicorn/no-array-sort': 'off',
  'unicorn/no-negated-condition': 'off',
  'unicorn/no-useless-undefined': 'off',
  'unicorn/numeric-separators-style': 'off',
  'unicorn/prefer-at': 'off',
  'unicorn/prefer-spread': 'off',
  'unicorn/prefer-string-replace-all': 'off',
  'unicorn/prefer-ternary': 'off',
  'unicorn/switch-case-braces': 'off',
} as const;

// Mirrors ixartz/Next-js-Boilerplate's oxlint.config.ts.
export default defineConfig({
  env: core.env,
  extends: [core, react, next],
  ignorePatterns: [
    ...core.ignorePatterns,
    // Agent tooling, not part of the app
    '.agents/**',
    '.claude/**',
    '.continue/**',
    '.atl/**',
    // Generated, vendored or non-app code (legacy ESLint ignores)
    'docs/AppWeb-React/**',
    'drizzle/**',
  ],
  rules: {
    'no-warning-comments': 'off', // Allow TODO and FIXME comments
    'no-inline-comments': 'off', // Allow nearby comments

    'sort-keys': 'off',
    'func-style': 'off',

    'typescript/no-unsafe-assignment': 'off', // Allow implicit `any` assignments
    'typescript/no-unsafe-call': 'off', // Allow implicit `any` calls
    'typescript/no-unsafe-member-access': 'off', // Allow member access on implicit `any` values
    'typescript/strict-boolean-expressions': 'off', // Allow non-boolean conditional checks
    // Boilerplate: ['error', 'type'] (use `type` instead of `interface`). Progressive migration: legacy code uses interfaces
    'typescript/consistent-type-definitions': 'off',
    'typescript/no-misused-promises': 'off', // React Hook Form's handleSubmit returns a Promise-typed handler
    'typescript/strict-void-return': 'off', // Allow functions returning Promise<void> where void functions are expected
    'typescript/prefer-regexp-exec': 'off', // Allow use of String#match

    'prefer-named-capture-group': 'off', // Allow unnamed capture groups in regexes

    'react/function-component-definition': 'off', // Allow function declarations and arrow components
    'react/no-unstable-nested-components': 'off', // Allow inline render props

    'unicorn/filename-case': 'off', // Impossible to enforce consistent filename case due to multiple conventions

    // --- JSDoc Rules ---
    'jsdoc/require-param': 'error',
    'jsdoc/require-param-description': 'error',
    'jsdoc/require-returns': 'error',
    'jsdoc/require-returns-description': 'error',

    ...progressiveMigration,
  },
  options: {
    typeAware: true,
    reportUnusedDisableDirectives: 'error',
  },
});
