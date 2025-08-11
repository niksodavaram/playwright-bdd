import { Before, After } from '@cucumber/cucumber';
import { page } from './playwright';

Before(async () => {
  console.log('Starting a new scenario...');
  await page.goto('about:blank'); // Reset to a blank page
});

After(async () => {
  console.log('Scenario complete.');
});