# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newloginform.spec.ts >> NewLoginForm E2E Tests >> should display error message for empty fields
- Location: e2e\newloginform.spec.ts:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Login' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - heading "Welcome to Pet Store" [level=1] [ref=e3]
    - link "View Products" [ref=e4] [cursor=pointer]:
      - /url: /products
  - button "Open Next.js Dev Tools" [ref=e10] [cursor=pointer]
  - alert [ref=e14]
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | 
  3  | test.describe('NewLoginForm E2E Tests', () => {
  4  |     test('should display error message for empty fields', async ({page}) => {
  5  |         await page.goto('/');
  6  |         const submitButton = page.getByRole('button', {name: 'Login'});
> 7  |         await submitButton.click();
     |                            ^ Error: locator.click: Test timeout of 30000ms exceeded.
  8  |         await expect(page.getByText('All fields are required.')).toBeVisible();
  9  | 
  10 |     });
  11 |     test('should display error message for invalid email', async ({page}) => {
  12 |         const submitButton = page.getByRole('button', {name: 'Login'});
  13 |         const emailInput = page.getByLabel('Email');
  14 |         const passwordInput = page.getByLabel('Password');
  15 |         await page.goto('/');
  16 |         await emailInput.fill('invalid-email');
  17 |         await passwordInput.fill('password123');
  18 |         await submitButton.click();
  19 |         await expect(page.getByText('Please enter a valid email.')).toBeVisible();
  20 |     })
  21 |     test('should display error message for short password', async ({page}) => {
  22 |         const submitButton = page.getByRole('button', {name: 'Login'});
  23 |         const emailInput = page.getByLabel('Email');
  24 |         const passwordInput = page.getByLabel('Password');
  25 |         await page.goto('/');
  26 |         await emailInput.fill('test@example.com');
  27 |         await passwordInput.fill('123');
  28 |         await submitButton.click();
  29 |         await expect(page.getByText('Password must be at least 6 characters.')).toBeVisible();
  30 |     })
  31 |     test('should display success message for valid credentials', async ({page}) => {
  32 |         const submitButton = page.getByRole('button', {name: 'Login'});
  33 |         const emailInput = page.getByLabel('Email');
  34 |         const passwordInput = page.getByLabel('Password');
  35 |         await page.goto('/');
  36 |         await emailInput.fill('test@example.com');
  37 |         await passwordInput.fill('password123');
  38 |         await submitButton.click();
  39 |         await expect(page.getByText('Login successful!')).toBeVisible();
  40 |     })
  41 |     test('should display error message for invalid credentials', async ({page}) => {
  42 |         await page.goto('/');
  43 |         const submitButton = page.getByRole('button', {name: 'Login'});
  44 |         const emailInput = page.getByLabel('Email');
  45 |         const passwordInput = page.getByLabel('Password');
  46 |         await emailInput.fill('anh@eosits.com');
  47 |         await passwordInput.fill('wrongpassword123');
  48 |         await submitButton.click();
  49 |         await expect(page.getByText('Invalid email or password.')).toBeVisible();
  50 |     })
  51 | })
  52 | 
```