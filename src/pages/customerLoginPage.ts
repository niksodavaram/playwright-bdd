import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async logOut() {
    await this.page.click(`a:has-text('Log Out')`);
  }

  async login(username: string, password: string) {
    await this.page.fill('input[name="username"]', username);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('input[value="Log In"]');
  }

  async validateWelcomeMessage(expectedName: string) {
    const text = await this.page.textContent('p.smallText');
    expect(text).toContain(`Welcome ${expectedName}`);
  }


}