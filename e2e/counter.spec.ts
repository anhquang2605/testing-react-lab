import {test, expect} from "@playwright/test";

test('Counter component should increment and decrement correctly', async ({ page }) => {
  const inButton = page.getByRole('button', {name: 'Increment'});
  const desButton = page.getByRole('button', {name: 'Decrement'});
  const resetButton = page.getByRole('button', {name: 'Reset'});
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Counter: / })).toHaveText('Counter: 0');
  await inButton.click();
  await expect(page.getByRole('heading', { name: /Counter: / })).toHaveText('Counter: 1');
  await inButton.click();
  await expect(page.getByRole('heading', { name: /Counter: / })).toHaveText('Counter: 2');
  await resetButton.click();
  await expect(page.getByRole('heading', { name: /Counter: / })).toHaveText('Counter: 0');
})