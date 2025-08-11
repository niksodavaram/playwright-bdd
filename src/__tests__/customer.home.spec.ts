import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/customerLoginPage.ts';
import { HomePage } from '../pages/customerHomePage.ts';
import { RegisterPage } from '../pages/customerRegistrationPage.ts';;
import { generateRandomCustomerData } from '../data/randomCustomerData.ts';


test('Register and Login and navigate to Home page', async ({ page }) => {

  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  // Register 
  await registerPage.goto();
  await registerPage.clickRegisterCustomer();
  await page.waitForTimeout(3000);
  const customerData = generateRandomCustomerData();
  const { username, password} = await registerPage.registerCustomer(customerData);

  // Login 
  await loginPage.logOut();
  await loginPage.login(username, password);
  //await loginPage.validateWelcomeMessage(`Welcome ${username}`);

  // Click on the home icon/link
  await homePage.goToHome();

  await homePage.validateAccountServices();

});