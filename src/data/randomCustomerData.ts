import { faker } from "@faker-js/faker";

export interface CustomerData {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
    ssn: string;
    username: string;
    password: string;
}

export const generateRandomCustomerData = (): CustomerData => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const address = faker.location.streetAddress();
    const city = faker.location.city();
    const state = faker.location.state();
    const zipCode = faker.location.zipCode();
    const phone = faker.phone.number();
    const ssn = faker.string.numeric(9);
    const username = faker.internet.username({firstName, lastName}) + faker.string.numeric(3);
    const password = faker.internet.password({length: 10, memorable: false, pattern: /[A-Za-z0-9@#$%^&*]/ });

    return {
    firstName,
    lastName,
    address,
    city,
    state,
    zipCode,
    phone,
    ssn,
    username,
    password,
  };

}