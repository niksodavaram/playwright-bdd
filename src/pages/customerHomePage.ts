// homePage.ts
import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  // Locator for the Home icon/link
  get homeIcon() {
    return this.page.getByRole('link', { name: 'home', exact: true });
  }

  // Clicks the Home icon/link
  async goToHome() {
    await this.homeIcon.click();
  }

  async validateAccountServices() {
    await this.page.textContent('h2');
    
  }

}