# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: counter.spec.ts >> Counter component should increment and decrement correctly
- Location: e2e\counter.spec.ts:3:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('heading', { name: /Counter:/ })
Expected: "Counter: 0"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByRole('heading', { name: /Counter:/ }) with timeout 5000ms
  - waiting for getByRole('heading', { name: /Counter:/ })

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
  1  | import {test, expect} from "@playwright/test";
  2  | 
  3  | test('Counter component should increment and decrement correctly', async ({ page }) => {
  4  |   const inButton = page.getByRole('button', {name: 'Increment'});
  5  |   const desButton = page.getByRole('button', {name: 'Decrement'});
  6  |   const resetButton = page.getByRole('button', {name: 'Reset'});
  7  |   await page.goto('/');
> 8  |   await expect(page.getByRole('heading', { name: /Counter:/ })).toHaveText('Counter: 0');
     |                                                                 ^ Error: expect(locator).toHaveText(expected) failed
  9  |   await inButton.click();
  10 |   await expect(page.getByRole('heading', { name: /Counter:/ })).toHaveText('Counter: 1');
  11 |   await inButton.click();
  12 |   await expect(page.getByRole('heading', { name: /Counter:/ })).toHaveText('Counter: 2');
  13 |   await resetButton.click();
  14 |   await expect(page.getByRole('heading', { name: /Counter:/ })).toHaveText('Counter: 0');
  15 | })
```