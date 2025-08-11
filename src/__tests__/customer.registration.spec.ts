import { test } from '@playwright/test';
import { RegisterPage } from '../pages/customerRegistrationPage.ts'; // Import the Register POM
import { generateRandomCustomerData } from '../data/randomCustomerData.ts'; // Import the random data generator

test.skip('Register a new customer', async ({ page }) => {
  // Initialize the Register POM
  const register = new RegisterPage(page);

  // Generate random customer data
  const customerData = generateRandomCustomerData();

  // Navigate to the registration page
  await page.goto('https://example.com'); // Replace with your website URL
  await register.clickRegisterCustomer();

  // Fill out and submit the registration form
  await register.registerCustomer(customerData);

  // Verify the registration was successful
  //await register.verifyRegistrationSuccess();

  // Log the customer data for debugging or record-keeping
  console.log('Registered Customer:', customerData);
});