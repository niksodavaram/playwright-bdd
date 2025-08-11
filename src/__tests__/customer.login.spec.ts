import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/customerLoginPage.ts';
import testData from '../data/test-data.json' assert { type: "json" };

// Use first set of credentials from the array
const { username, password } = testData[0];

test.describe.skip('Login Page', () => {
  test.skip('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);


    await loginPage.login(username, password);
    await page.waitForTimeout(4000); // Wait 2 seconds after login
    
  
  });
});