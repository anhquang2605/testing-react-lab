# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-preference.spec.ts >> Product Preferences >> should filter gaming products only
- Location: e2e\product-preference.spec.ts:17:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('#product-list').getByRole('listitem')
Expected: 3
Received: 2
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('#product-list').getByRole('listitem') with timeout 5000ms
  - waiting for locator('#product-list').getByRole('listitem')
    14 × locator resolved to 2 elements
       - unexpected value "2"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main [ref=e2]:
    - heading "Product Preferences" [level=1] [ref=e3]
    - generic [ref=e4]:
      - heading "Filter by Features" [level=2] [ref=e5]
      - generic [ref=e6]:
        - checkbox "Gaming" [checked] [active] [ref=e7]
        - text: Gaming
      - generic [ref=e8]:
        - checkbox "Wireless" [ref=e9]
        - text: Wireless
    - generic [ref=e10]:
      - heading "Sort by Price" [level=2] [ref=e11]
      - generic [ref=e12]:
        - radio "Default" [checked] [ref=e13]
        - text: Default
      - generic [ref=e14]:
        - 'radio "Price: Low to High" [ref=e15]'
        - text: "Price: Low to High"
      - generic [ref=e16]:
        - 'radio "Price: High to Low" [ref=e17]'
        - text: "Price: High to Low"
    - generic [ref=e18]:
      - heading "Products" [level=2] [ref=e19]
      - paragraph [ref=e20]: Showing 2 products
      - list [ref=e21]:
        - listitem [ref=e22]: Gaming Mouse - $29.99
        - listitem [ref=e23]: Mechanical Keyboard - $79.99
  - button "Open Next.js Dev Tools" [ref=e29] [cursor=pointer]
  - alert [ref=e33]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | import {products} from '@/src/components/ProductPreferences';
  3  | test.describe('Product Preferences', () => {
  4  |     //Test 1 — Initial state
  5  |     test('should filter products by features', async ({ page }) => {
  6  |         await page.goto('/');
  7  |         const heading = page.getByRole('heading', { name: 'Product Preferences' });
  8  |         await expect(heading).toBeVisible();
  9  |         const gamingCheckbox = page.getByLabel('Gaming');
  10 |         const wirelessCheckbox = page.getByLabel('Wireless');
  11 |         await expect(gamingCheckbox).not.toBeChecked();
  12 |         await expect(wirelessCheckbox).not.toBeChecked();
  13 |         const defaultRadio = page.getByLabel('Default');
  14 |         await expect(defaultRadio).toBeChecked();
  15 |     })
  16 |     //Test 2 — Gaming checkboxes
  17 |     test('should filter gaming products only', async ({ page }) => {
  18 |         await page.goto('/');
  19 |         const gamingCheckbox = page.getByLabel('Gaming');
  20 |         await gamingCheckbox.check();
  21 |         const thelist = page.locator('#product-list').getByRole('listitem');
> 22 |         await expect(thelist).toHaveCount(3);
     |                               ^ Error: expect(locator).toHaveCount(expected) failed
  23 |         const filteredProducts = products.filter(product => product.gaming);
  24 |         for (let i = 0; i < filteredProducts.length; i++) {
  25 |             await expect(thelist.nth(i)).toHaveText(`${filteredProducts[i].name} - $${filteredProducts[i].price}`);
  26 |         }
  27 |     })
  28 | })
```