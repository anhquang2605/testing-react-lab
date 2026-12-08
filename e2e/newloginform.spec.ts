import {expect, test} from '@playwright/test';

test('should display error message for empty fields', async ({page}) => {
  await page.goto('/');
  const submitButton = page.getByRole('button', {name: 'Login'});
    await submitButton.click();
    const message = page.getByRole('alert');
    await expect(page.getByText('All fields are required.')).toBeVisible();

});
test('should display error message for invalid email', async ({page}) => {
  const submitButton = page.getByRole('button', {name: 'Login'});
  const emailInput = page.getByLabel('Email');
  const passwordInput = page.getByLabel('Password');
})