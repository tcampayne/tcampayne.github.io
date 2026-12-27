import { defineConfig, devices } from '@playwright/test';

// Tests run against the production build served by `astro preview`.
// Locally we use the installed Google Chrome (channel: 'chrome') to avoid downloading browsers.
const channel = process.env.CI ? undefined : 'chrome';
// BASE_URL=https://tcampayne.github.io npx playwright test  -> runs the same suite against the live site.
const baseURL = process.env.BASE_URL ?? 'http://localhost:4321';
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  timeout: 60_000,
  retries: 1, // local Chrome occasionally takes >30s on first launch; retries are reported as 'flaky'
  reporter: [['list']],
  use: { baseURL, channel },
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run preview -- --port 4321 --ignore-lock', url: 'http://localhost:4321', reuseExistingServer: !process.env.CI, timeout: 60_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel, viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel, viewport: { width: 390, height: 844 } } },
  ],
});
