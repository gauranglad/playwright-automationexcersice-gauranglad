import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await expect(page).toHaveTitle(/Automation Exercise/);
  await page.getByRole('button', { name: 'Consent' }).click();
  await expect(page).toHaveURL('https://automationexercise.com/');
  await expect(page.getByRole('link', { name: 'Products' })).toBeVisible();
  await expect(page.locator('#header')).toContainText('Products');
  await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();
  await expect(page.locator('#header')).toContainText('Cart');
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page).toHaveTitle('Automation Exercise - Signup / Login');
  await page.goBack();
  await expect(page).toHaveTitle(/Automation Exercise/);
});