import { Before, After } from '@cucumber/cucumber'; // Import hooks
import { chromium, Browser, Page } from 'playwright';

let browser: Browser;
export let page: Page;

// Cucumber hooks
Before(async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
});

After(async () => {
  await browser.close();
});