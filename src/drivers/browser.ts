import { chromium, firefox, webkit, Browser, Page, BrowserType, LaunchOptions } from '@playwright/test';

// Supported browser types
type SupportedBrowser = 'chromium' | 'firefox' | 'webkit' | 'msedge';

// Browser instance cache
let browser: Browser | undefined;
let page: Page | undefined;

// Helper to get the correct browser type
function getBrowserType(name: SupportedBrowser): BrowserType<Browser> {
  switch (name) {
    case 'chromium':
      return chromium;
    case 'firefox':
      return firefox;
    case 'webkit':
      return webkit;
    case 'msedge':
      // Use the 'msedge' channel in Chromium for Microsoft Edge
      return chromium;
    default:
      throw new Error(`Unsupported browser: ${name}`);
  }
}

// Get or launch the browser
export async function getBrowser(browserName: SupportedBrowser = 'chromium'): Promise<Browser> {
  if (!browser) {
    const options: LaunchOptions = { headless: false };
    if (browserName === 'msedge') {
      options.channel = 'msedge';
    }
    browser = await getBrowserType(browserName).launch(options);
  }
  return browser;
}

// Get or create a new page
export async function getPage(browserName: SupportedBrowser = 'chromium'): Promise<Page> {
  if (!page) {
    const browserInstance = await getBrowser(browserName);
    page = await browserInstance.newPage();
  }
  return page;
}

// Close the browser and cleanup
export async function closeBrowser() {
  if (browser) {
    await browser.close();
    browser = undefined;
    page = undefined;
  }
}