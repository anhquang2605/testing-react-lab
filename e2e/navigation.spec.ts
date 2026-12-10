import {expect, test} from '@playwright/test';
test.describe('Navigation E2E Tests', () => {
    test('should navigate to the products page when clicking the link', async ({page}) => {
        await page.goto('/');
        await expect(page.getByText('Welcome to Pet Store')).toBeVisible();
        const theLink = page.getByRole('link', {name: 'View Products'});
        await theLink.click();
        //const url = page.url();
        await expect(page).toHaveURL(/\/products$/);
        await expect(page.getByRole('heading', {name: 'Products'})).toBeVisible();
    })
})