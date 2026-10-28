import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', workers: 2, retries: 0,
  use: { launchOptions: { args: ['--disable-blink-features=AutomationControlled'], ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}) }, baseURL: 'http://127.0.0.1:4388', trace: 'retain-on-failure' },
  webServer: {
    command: 'pnpm preview --port 4388', url: 'http://127.0.0.1:4388', reuseExistingServer: false,
  },
});
