# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: products.spec.ts >> Product List E2E Tests >> should display an error message when there is a network error
- Location: e2e\products.spec.ts:30:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Unable to load products.')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Unable to load products.') with timeout 5000ms
  - waiting for getByText('Unable to load products.')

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
  1  | import {test, expect, Page} from '@playwright/test';
  2  | const MOCK_PRODUCTS = [
  3  |     { id: 1, name: 'Gaming Mouse', price: 29.99 },
  4  |     { id: 2, name: 'Mechanical Keyboard', price: 79.99 },
  5  | ];
  6  | test.describe('Product List E2E Tests', () => {
  7  |     //Test 1: Successful API response
  8  |     test('should display products fetched from the API', async ({page}) => {
  9  |         await mockAPIGet(page);
  10 |         await page.goto('/');
  11 |         for (const product of MOCK_PRODUCTS) {
  12 |             await expect(page.getByText(product.name)).toBeVisible();
  13 |             await expect(page.getByText(`$${product.price.toFixed(2)}`)).toBeVisible();
  14 |         }
  15 |     });
  16 |     //Test 2: API failure
  17 |     test('should display an error message when the API fails', async ({page}) => {
  18 | 
  19 |         await page.route('**/api/products', async (route) => {
  20 |             await route.fulfill({
  21 |                 body: JSON.stringify({ error: 'Internal Server Error' }),
  22 |                 contentType: 'application/json',
  23 |                 status: 500,
  24 |             });
  25 |         });
  26 |         await page.goto('/');
  27 |         await expect(page.getByText('Unable to load products.')).toBeVisible();
  28 |     });
  29 |     //Test 3: network error
  30 |     test('should display an error message when there is a network error', async ({page}) => {
  31 |         await page.route('**/api/products', async (route) => {
  32 |             await route.abort();
  33 |         });
  34 |         await page.goto('/');
> 35 |         await expect(page.getByText('Unable to load products.')).toBeVisible();
     |                                                                  ^ Error: expect(locator).toBeVisible() failed
  36 |     })
  37 |     //Test 4: Loading state
  38 |     test('should display a loading message while fetching products', async ({page}) => {
  39 |         // Delay the API response by 2 seconds
  40 |         await mockAPIGet(page, true);
  41 |         await page.goto('/');
  42 |         await expect(page.getByText('Loading products...')).toBeVisible();
  43 |         await expect(page.getByText('Loading products...')).not.toBeVisible();
  44 |         for (const product of MOCK_PRODUCTS) {
  45 |             await expect(page.getByText(product.name)).toBeVisible();
  46 |             await expect(page.getByText(`$${product.price.toFixed(2)}`)).toBeVisible();
  47 |         }
  48 |     })
  49 | });
  50 | 
  51 | const mockAPIGet = async (page: Page, isDelayed: boolean = false) => {
  52 |      await page.route('**/api/products', async (route) => {
  53 |             if (isDelayed) {
  54 |                  await new Promise((resolve) => setTimeout(resolve, 2000));
  55 |             }
  56 |             const jsonResponse = {
  57 |                 products: MOCK_PRODUCTS,
  58 |             };
  59 |             await route.fulfill({
  60 |                 body: JSON.stringify(jsonResponse),
  61 |                 contentType: 'application/json',
  62 |                 status: 200,
  63 |             });
  64 |     });
  65 | }
  66 | 
```