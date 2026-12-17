# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: delete-product.spec.ts >> Delete Product Test >> dialog accessible and attribute check
- Location: e2e\delete-product.spec.ts:47:5

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('dialog', { name: 'Confirm Deletion' })
Expected: "true"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('dialog', { name: 'Confirm Deletion' }) with timeout 5000ms
  - waiting for getByRole('dialog', { name: 'Confirm Deletion' })

```

```yaml
- main:
  - heading "Product Management" [level=1]
  - paragraph: Gaming Mouse - $29.99
  - button "Delete Product"
- alert
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test.describe('Delete Product Test', () => {
  4  |     test('initial stage', async ({page}) => {
  5  |         await page.goto('/');
  6  |          const modal = page.getByRole('dialog', {
  7  |             name: "Confirm Deletion"
  8  |         });
  9  |         await expect(page.getByText("Gaming Mouse - $29.99")).toBeVisible();
  10 |         await expect(modal).not.toBeVisible();
  11 |     })
  12 |     test('click delete a product', async ({page}) => {
  13 |         await page.goto('/');
  14 |         const modal = page.getByRole('dialog', {
  15 |             name: "Confirm Deletion"
  16 |         });
  17 |         const deleteProdButton =  page.getByRole('button', {name: "Delete Product"});
  18 |         await deleteProdButton.click();
  19 |         await expect(modal).toBeVisible();
  20 |     })
  21 |     test('click delete a product, then cancel', async ({page}) => {
  22 |         await page.goto('/');
  23 |         const modal = page.getByRole('dialog', {
  24 |             name: "Confirm Deletion"
  25 |         });
  26 |         const deleteProdButton =  page.getByRole('button', {name: "Delete Product"});
  27 |         await deleteProdButton.click();
  28 |         await expect(modal).toBeVisible();
  29 |         const cancelButton = modal.getByRole('button', {name:"Cancel"});
  30 |         await cancelButton.click();
  31 |         await expect(modal).not.toBeVisible();
  32 |         await expect(page.getByText("Gaming Mouse - $29.99")).toBeVisible();
  33 |     })
  34 |     test('click delete a product, then confirm', async ({page}) => {
  35 |         await page.goto('/');
  36 |         const modal = page.getByRole('dialog', {
  37 |             name: "Confirm Deletion"
  38 |         });
  39 |         const deleteProdButton =  page.getByRole('button', {name: "Delete Product"});
  40 |         await deleteProdButton.click();
  41 |         await expect(modal).toBeVisible();
  42 |         const confirmButton = modal.getByRole('button', {name:"Confirm Delete"});
  43 |         await confirmButton.click();
  44 |         await expect(modal).not.toBeVisible();
  45 |         await expect(page.getByText("Gaming Mouse - $29.99")).not.toBeVisible();
  46 |     })
  47 |     test('dialog accessible and attribute check', async({page})=> {
  48 |          await page.goto('/');
  49 |          const modal = page.getByRole('dialog', {
  50 |             name: "Confirm Deletion"
  51 |         });
> 52 |         await expect(modal).toHaveAttribute("aria-modal", "true");
     |                             ^ Error: expect(locator).toHaveAttribute(expected) failed
  53 |        
  54 |     })
  55 | })
  56 | 
```