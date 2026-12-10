# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> Navigation E2E Tests >> should navigate to the products page when clicking the link
- Location: e2e\navigation.spec.ts:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Welcome to Pet Store')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Welcome to Pet Store') with timeout 5000ms
  - waiting for getByText('Welcome to Pet Store')

```

```yaml
- main:
  - heading "Pet Store Products" [level=1]
  - heading "Gaming Mouse" [level=2]
  - paragraph: $29.99
  - button "Add to Cart"
  - heading "Mechanical Keyboard" [level=2]
  - paragraph: $79.99
  - button "Add to Cart"
  - heading "Gaming Headset" [level=2]
  - paragraph: $59.99
  - button "Add to Cart"
  - region "Shopping Cart":
    - heading "Shopping Cart" [level=2]
    - paragraph: "Items in cart: 0"
    - paragraph: "Total: $0.00"
- alert
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | test.describe('Navigation E2E Tests', () => {
  3  |     test('should navigate to the products page when clicking the link', async ({page}) => {
  4  |         await page.goto('/');
> 5  |         await expect(page.getByText('Welcome to Pet Store')).toBeVisible();
     |                                                              ^ Error: expect(locator).toBeVisible() failed
  6  |         const theLink = page.getByRole('link', {name: 'View Products'});
  7  |         await theLink.click();
  8  |         //const url = page.url();
  9  |         await expect(page).toHaveURL(/\/products$/);
  10 |         await expect(page.getByRole('heading', {name: 'Products'})).toBeVisible();
  11 |     })
  12 | })
```