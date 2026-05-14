// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright Configuration
 * ────────────────────────
 * Auto-generated from TOSCA .TSU file migration.
 *
 * Docs: https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  // ── Test Directory ──────────────────────────────────────────
  testDir: './tests',

  // ── Run Settings ────────────────────────────────────────────
  fullyParallel: true,              // Run tests in parallel
  forbidOnly: !!process.env.CI,     // Fail CI if test.only is left
  retries: process.env.CI ? 2 : 0,  // Retry on CI only
  workers: process.env.CI ? 1 : undefined,
  timeout: 30000,                    // 30 second timeout per test

  // ── Reporter ────────────────────────────────────────────────
  reporter: [
    ['html', { open: 'never' }],     // HTML report
    ['list']                          // Console output
  ],

  // ── Shared Settings ─────────────────────────────────────────
  use: {
    baseURL: 'https://demo-store.example.com/login',
    trace: 'on-first-retry',         // Capture trace on retry
    screenshot: 'only-on-failure',   // Screenshot on failure
    video: 'retain-on-failure',      // Video on failure
  },

  // ── Browser Projects ────────────────────────────────────────
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment to test on more browsers:
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
