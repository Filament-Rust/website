import { defineConfig, devices } from '@playwright/test';

// E2E runs on the HOST against the docker dev stack behind the apache proxy (`make up` first);
// there is no webServer block and no MSW. The mkcert root CA is in the host trust store
// (dev-tools certs setup), so TLS stays verified; set E2E_IGNORE_HTTPS_ERRORS=1 where it is not.
// The web app's own host (registry subdomain + DEV_DOMAIN); kind_next_scaffold renders it.
const baseURL = process.env.E2E_BASE_URL ?? 'https://filamentrust.local:8443';
const ignoreHTTPSErrors = process.env.E2E_IGNORE_HTTPS_ERRORS === '1';
// Without /etc/hosts entries: E2E_HOST_RESOLVER_RULES="MAP *.filamentrust.local 127.0.0.1".
const hostResolverRules = process.env.E2E_HOST_RESOLVER_RULES;

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    ignoreHTTPSErrors,
    // ADAPT: default locale of the product.
    locale: 'tr-TR',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    launchOptions: hostResolverRules
      ? { args: [`--host-resolver-rules=${hostResolverRules}`] }
      : undefined,
  },
  // ADAPT: the design's reference viewports.
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 5'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
