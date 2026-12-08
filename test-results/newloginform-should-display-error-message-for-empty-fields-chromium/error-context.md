# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newloginform.spec.ts >> should display error message for empty fields
- Location: e2e\newloginform.spec.ts:3:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('alert')
Expected: "All fields are required."
Error: strict mode violation: getByRole('alert') resolved to 2 elements:
    1) <p role="alert">All fields are required.</p> aka getByText('All fields are required.')
    2) <div role="alert" aria-live="assertive" id="__next-route-announcer__"></div> aka locator('[id="__next-route-announcer__"]')

Call log:
  - Expect "toHaveText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - heading "Login" [level=1] [ref=e3]
    - generic [ref=e4]:
      - text: Email
      - textbox "Email" [ref=e5]
    - generic [ref=e6]:
      - text: Password
      - textbox "Password" [ref=e7]
    - button "Login" [active] [ref=e8]
    - alert [ref=e9]: All fields are required.
  - button "Open Next.js Dev Tools" [ref=e15] [cursor=pointer]
  - alert [ref=e19]
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | 
  3  | test('should display error message for empty fields', async ({page}) => {
  4  |   await page.goto('/');
  5  |   const submitButton = page.getByRole('button', {name: 'Login'});
  6  |     await submitButton.click();
  7  |     const message = page.getByRole('alert');
> 8  |     await expect(message).toHaveText('All fields are required.');
     |                           ^ Error: expect(locator).toHaveText(expected) failed
  9  | 
  10 | });
  11 | test('should display error message for invalid email', async ({page}) => {
  12 |   const submitButton = page.getByRole('button', {name: 'Login'});
  13 |   const emailInput = page.getByLabel('Email');
  14 |   const passwordInput = page.getByLabel('Password');
  15 | })
```