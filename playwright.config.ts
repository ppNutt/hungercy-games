import { defineConfig, devices } from '@playwright/test'

/**
 * Smoke tests run against the production build served by `vite preview`.
 * Run `npm test` (builds first) or `npx playwright test` after `npm run build`.
 *
 * To also test a live deployment, set PAGES_BASE_URL, e.g.
 *   PAGES_BASE_URL=https://user.github.io/repo/ npx playwright test
 */
const pagesBaseUrl = process.env.PAGES_BASE_URL

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: {
    baseURL: pagesBaseUrl ?? 'http://127.0.0.1:4173/',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: pagesBaseUrl
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
        url: 'http://127.0.0.1:4173/',
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
})
