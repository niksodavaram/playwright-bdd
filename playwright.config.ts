import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000, // Global timeout for tests (60 seconds)
  retries: 1, // Retry failed tests once
  workers: process.env.CI ? 4 : 2, // Use more workers in CI (4), 2 locally

  // Test reporters for better result visualization
  reporter: [
    ['list'], // Prints results to console
    ['html', { outputFolder: 'playwright-report' }], // Generates an HTML report
    ['junit', { outputFile: 'results.xml' }], // JUnit XML report (for CI integration)
    ['json', { outputFile: 'results.json' }], // JSON report for further processing
    ['allure-playwright'], // Allure reporting
  ],

  use: {
    headless: false, // Run in headed mode for debugging
    viewport: { width: 1280, height: 720 }, // Default viewport size
    ignoreHTTPSErrors: true, // Ignore HTTPS certificate errors
    actionTimeout: 10000, // Timeout for individual actions (10 seconds)
    navigationTimeout: 30000, // Timeout for navigation (30 seconds)

    // Screenshots: Capture screenshots for debugging
    screenshot: 'only-on-failure', // Options: 'on', 'off', 'only-on-failure'

    // Videos: Record test execution
    video: 'retain-on-failure', // Options: 'on', 'off', 'retain-on-failure'

    // Tracing: Capture traces for debugging
    trace: 'on-first-retry', // Options: 'on', 'off', 'retain-on-failure', 'on-first-retry'

    // Storage State: Save login/session state for reusability
    storageState: 'auth.json', // Authenticated session state

    // Test execution in different contexts/browsers
    browserName: 'chromium', // Default browser (chromium, firefox, webkit)
  },

  // Skip tests marked with @skip
  grepInvert: /@skip/,

  // Projects: Run tests in multiple browsers and configurations
  projects: [
    {
      name: 'Chromium',
      use: {
        browserName: 'chromium', // Run tests in Chromium
        viewport: { width: 1280, height: 720 }, // Custom viewport for Chromium
      },
    },
    {
      name: 'Firefox',
      use: {
        browserName: 'firefox', // Run tests in Firefox
        viewport: { width: 1280, height: 720 }, // Custom viewport for Firefox
      },
    },
    {
      name: 'WebKit',
      use: {
        browserName: 'webkit', // Run tests in WebKit (Safari engine)
        viewport: { width: 1280, height: 720 }, // Custom viewport for WebKit
      },
    },
  ],

  // Configure CI/CD specific options
  outputDir: 'test-results/', // Directory for storing artifacts (screenshots, videos, traces)
});