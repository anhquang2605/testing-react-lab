import {expect, test} from '@playwright/test';

test.describe('NewLoginForm E2E Tests', () => {
    test('should display error message for empty fields', async ({page}) => {
        await page.goto('/');
        const submitButton = page.getByRole('button', {name: 'Login'});
        await submitButton.click();
        await expect(page.getByText('All fields are required.')).toBeVisible();

    });
    test('should display error message for invalid email', async ({page}) => {
        const submitButton = page.getByRole('button', {name: 'Login'});
        const emailInput = page.getByLabel('Email');
        const passwordInput = page.getByLabel('Password');
        await page.goto('/');
        await emailInput.fill('invalid-email');
        await passwordInput.fill('password123');
        await submitButton.click();
        await expect(page.getByText('Please enter a valid email.')).toBeVisible();
    })
    test('should display error message for short password', async ({page}) => {
        const submitButton = page.getByRole('button', {name: 'Login'});
        const emailInput = page.getByLabel('Email');
        const passwordInput = page.getByLabel('Password');
        await page.goto('/');
        await emailInput.fill('test@example.com');
        await passwordInput.fill('123');
        await submitButton.click();
        await expect(page.getByText('Password must be at least 6 characters.')).toBeVisible();
    })
    test('should display success message for valid credentials', async ({page}) => {
        const submitButton = page.getByRole('button', {name: 'Login'});
        const emailInput = page.getByLabel('Email');
        const passwordInput = page.getByLabel('Password');
        await page.goto('/');
        await emailInput.fill('test@example.com');
        await passwordInput.fill('password123');
        await submitButton.click();
        await expect(page.getByText('Login successful!')).toBeVisible();
    })
    test('should display error message for invalid credentials', async ({page}) => {
        await page.goto('/');
        const submitButton = page.getByRole('button', {name: 'Login'});
        const emailInput = page.getByLabel('Email');
        const passwordInput = page.getByLabel('Password');
        await emailInput.fill('anh@eosits.com');
        await passwordInput.fill('wrongpassword123');
        await submitButton.click();
        await expect(page.getByText('Invalid email or password.')).toBeVisible();
    })
})
