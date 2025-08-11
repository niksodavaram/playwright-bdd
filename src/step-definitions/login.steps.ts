import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../support/playwright.ts'; // Playwright instance
import { LoginPage } from '../pages/customerLoginPage.ts';

const loginPage = new LoginPage(page);

Given('the user navigates to the login page', async () => {
  // Use base URL from config.json
  const baseUrl = process.env.ENV === 'test'
    ? 'https://parabank.parasoft.com/parabank/index.htm'
    : 'https://dev.parabank.parasoft.com/parabank/index.htm';
  await page.goto(baseUrl);
});

When('the user logs in with username {string} and password {string}', async (username: string, password: string) => {
  await loginPage.login(username, password);
});

Then('the user should see a welcome message {string}', async (expectedMessage: string) => {
  await loginPage.validateWelcomeMessage(expectedMessage);
});