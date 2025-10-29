import { test, expect } from '@playwright/test';

test.beforeEach( async({page}) => {
  await page.goto('https://petclinic.bondaracademy.com/');
})

test('Home page is opened and Welcome message is displayed', async ({page}) => {
  await expect(page.locator('.title')).toHaveText('Welcome to Petclinic')
});




