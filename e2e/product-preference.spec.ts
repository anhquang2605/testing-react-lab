import {test, expect} from '@playwright/test';

test.describe('Product Preferences', () => {
    test('should filter products by features', async ({ page }) => {
        await page.goto('/');
        const heading = page.getByRole('heading', { name: 'Product Preferences' });
        await expect(heading).toBeVisible();
        const gamingCheckbox = page.getByLabel('Gaming');
        const wirelessCheckbox = page.getByLabel('Wireless');
        await expect(gamingCheckbox).not.toBeChecked();
        await expect(wirelessCheckbox).not.toBeChecked();
        const defaultRadio = page.getByLabel('Default');
        await expect(defaultRadio).toBeChecked();
    })
})