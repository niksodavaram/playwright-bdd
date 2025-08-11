import { expect, Page } from '@playwright/test'
import { CustomerData } from '../data/randomCustomerData';
import { config } from '../utils/config.ts';

export class RegisterPage {
    constructor(private page: Page) {}

    async goto() {
        await this.page.goto(config.baseUrl.test);
    }

    async clickRegisterCustomer() {
        const linkText = `a:has-text("Register")`;
        await this.page.click(linkText);
    }

    async registerCustomer(customerData: CustomerData) {
        // Fill out the registration form fields
        await this.page.fill('#customer\\.firstName', customerData.firstName);
        await this.page.fill('#customer\\.lastName',customerData.lastName);
        await this.page.fill('#customer\\.address\\.street', customerData.address);
        await this.page.fill('#customer\\.address\\.city', customerData.city);
        await this.page.fill('#customer\\.address\\.state', customerData.state);
        await this.page.fill('#customer\\.address\\.zipCode', customerData.zipCode);
        await this.page.fill('#customer\\.phoneNumber', customerData.phone);
        await this.page.fill('#customer\\.ssn', customerData.ssn);
        await this.page.fill('#customer\\.username', customerData.username);
        await this.page.fill('#customer\\.password', customerData.password);
        await this.page.fill('#repeatedPassword', customerData.password);

        // Subnmit the form
        await this.page.click('input[value="Register"]')

        // Verify Successful registraion by checking the small text Welcome
        const smallTextWelcome = `p.smallText b`;
        await expect(this.page.locator(`p.smalltext`)).toHaveText(smallTextWelcome);

        return {username: customerData.username, password: customerData.password };

    }
}