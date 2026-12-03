import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';

/**
 * ESLint 9 flat config. Run with `yarn lint` (= `eslint .`) — `next lint` was removed in Next 16
 * and `next build` no longer lints.
 *
 * eslint-config-next 16 already registers react, react-hooks, import, jsx-a11y and @next/next.
 * Only the jsx-a11y/recommended rules it leaves out are added here (re-extending the plugin
 * fails with "Cannot redefine plugin").
 */
const rulesEnabledByNext = new Set(
  [...nextCoreWebVitals, ...nextTypescript].flatMap((config) => Object.keys(config.rules ?? {}))
);

const missingA11yRules = Object.fromEntries(
  Object.entries(jsxA11y.flatConfigs.recommended.rules).filter(
    ([rule]) => !rulesEnabledByNext.has(rule)
  )
);

const eslintConfig = [
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'dist/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      'public/**',
      'next-env.d.ts',
    ],
  },

  ...nextCoreWebVitals,
  ...nextTypescript,

  { rules: missingA11yRules },

  prettierConfig,

  {
    settings: { react: { version: 'detect' } },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-empty-object-type': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      // next/link renders its own <a>.
      'jsx-a11y/anchor-is-valid': 'off',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      '@next/next/no-img-element': 'error',
    },
  },

  /**
   * Stack guards (rules 00 / 08): server data goes through RTK Query + getBaseQuery.
   * Extend the list with whatever the project decided against (e.g. a component kit).
   */
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@tanstack/*', 'react-query', 'swr'],
              message: 'RTK Query is the only server-data cache.',
            },
            { group: ['axios'], message: 'HTTP goes through getBaseQuery (RTK Query).' },
            {
              group: ['tailwindcss', 'tailwindcss/*'],
              message: 'Style with SCSS Modules + tokens.',
            },
          ],
          paths: [
            {
              name: 'react-redux',
              importNames: ['useDispatch', 'useSelector', 'useStore'],
              message: 'Use the typed hooks from @/store/hooks.',
            },
          ],
        },
      ],
    },
  },

  {
    // CommonJS config files (next, jest, next-i18next).
    files: ['*.js', '*.cjs'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },

  {
    files: [
      '**/__tests__/**',
      '**/*.test.{ts,tsx}',
      'jest.setup.ts',
      'e2e/**',
      'scripts/**',
      'src/mocks/**',
      'src/test-utils/**',
    ],
    rules: { 'no-console': 'off' },
  },
];

export default eslintConfig;
