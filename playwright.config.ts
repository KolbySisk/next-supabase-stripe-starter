import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);

/**
 * E2E は本番ビルド（next start）に対して実行し、CSP などを本番相当で検証する。
 * APP_ENV=staging：仮設定データとプロトタイプ画面を有効化（実データ・外部サービスは使用しない）。
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'off' },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'iphone', use: { ...devices['iPhone 15'], browserName: 'chromium' } },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { APP_ENV: 'staging', FORM_RATE_LIMIT_MAX: '1000', NEXT_TELEMETRY_DISABLED: '1', NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}` },
  },
});
