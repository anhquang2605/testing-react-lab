# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: shopping.spec.ts >> Shopping Cart >> user adds a product to the cart and sees the correct total
- Location: e2e\shopping.spec.ts:5:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Gaming Headset - $59.99')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Gaming Headset - $59.99') with timeout 5000ms
  - waiting for getByText('Gaming Headset - $59.99')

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
    - paragraph: "Items in cart: 2"
    - paragraph: Gaming Mouse - $29.99
    - paragraph: Mechanical Keyboard - $79.99
    - paragraph: "Total: $109.98"
- alert
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | import {products, Product} from '@/components/ShoppingCart';
  3  | 
  4  | test.describe('Shopping Cart', () => {
  5  |     test('user adds a product to the cart and sees the correct total', async ({ page }) => {
  6  |         await page.goto('/');
  7  |         for(const product of products) {
  8  |             await expect(page.getByText(product.name)).toBeVisible();
  9  |         }
  10 |         await expect(page.getByText('Items in cart: 0')).toBeVisible();
  11 |         await page.getByRole('button', { name: 'Add to Cart', exact: true }).first().click();
  12 |         await expect(page.getByText('Items in cart: 1')).toBeVisible();
  13 |         await page.getByRole('button', { name: 'Add to Cart', exact: true }).nth(1).click();
  14 |         await expect(page.getByText('Items in cart: 2')).toBeVisible();
  15 |         const total = products[0].price + products[1].price;
  16 |         for(const product of products){
> 17 |             await expect(page.getByText(`${product.name} - $${product.price.toFixed(2)}`)).toBeVisible();
     |                                                                                            ^ Error: expect(locator).toBeVisible() failed
  18 |         }
  19 |         await expect(page.getByText(`Total: $${total.toFixed(2)}`)).toBeVisible()
  20 |     })
  21 | })
```