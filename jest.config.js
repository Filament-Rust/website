// Jest config — rule 15-testing. `next/jest` wires SWC, CSS/SCSS module mocks (class names as
// keys), image mocks and `.env` loading from next.config.js.
const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const customJestConfig = {
  // jsdom + Node's fetch/stream/encoding globals that RTK Query and MSW need (see the file header).
  testEnvironment: '<rootDir>/jest.environment.js',
  // MSW 3 `msw/node` maps the `browser` export condition to `null`; jsdom resolves `browser`
  // by default, so resolve the plain (`default`/`require`) entry points instead.
  testEnvironmentOptions: { customExportConditions: [''] },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['<rootDir>/src/**/__tests__/**/*.test.{ts,tsx}'],
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/.next/', '<rootDir>/e2e/'],
  // `.next/standalone/package.json` duplicates the app's package name (haste collision).
  modulePathIgnorePatterns: ['<rootDir>/.next/'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/pages/_*.tsx',
    '!src/types/**',
    '!src/mocks/**',
    '!src/test-utils/**',
    '!src/**/__tests__/**',
    '!src/**/index.ts',
  ],
  // No coverageThreshold until the suite is meaningful — never claim a gate that does not exist.
};

// MSW 3 and its runtime dependencies ship ESM only. next/jest ignores all of node_modules for
// transformation (a custom `transformIgnorePatterns` can only append), so the first pattern is
// replaced with one that lets SWC compile these packages to CommonJS.
const ESM_PACKAGES = [
  'msw',
  '@mswjs/interceptors',
  '@msw/url',
  '@open-draft/until',
  'rettime',
  'until-async',
  'headers-polyfill',
  'tough-cookie',
  'cookie',
];

module.exports = async () => {
  const config = await createJestConfig(customJestConfig)();
  const [nodeModulesPattern, ...rest] = config.transformIgnorePatterns ?? [];
  const allowList = ESM_PACKAGES.map((name) => name.replace('/', '[\\\\/]')).join('|');

  return {
    ...config,
    transformIgnorePatterns: [
      // Keep next/jest's own transpiled-package allow-list and add the ESM packages to it.
      nodeModulesPattern
        ? nodeModulesPattern.replace('(?!(', `(?!(${allowList}|`)
        : `/node_modules/(?!(${allowList})/)`,
      ...rest,
    ],
  };
};
