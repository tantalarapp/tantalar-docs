import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', workers: 2, retries: 0,
  globalSetup: './scripts/check-test-build.mjs',
  testMatch: process.env.DOCS_ANALYTICS_TEST === '1' ? '**/analytics.spec.ts' : '**/smoke.spec.ts',
  use: { channel: 'chromium', launchOptions: { args: ['--disable-blink-features=AutomationControlled'], ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}) }, baseURL: 'http://127.0.0.1:4388', trace: 'retain-on-failure' },
  webServer: {
    // Astro-internal switch: keep the preview server in the foreground, where Playwright controls it.
    env: { ASTRO_PREVIEW_BACKGROUND: '1' },
    command: 'node scripts/check-test-build.mjs && pnpm preview --port 4388', url: 'http://127.0.0.1:4388', reuseExistingServer: false,
  },
});
