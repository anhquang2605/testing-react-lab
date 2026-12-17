import {test, expect} from '@playwright/test'

test.describe('Delete Product Test', () => {
    test('initial stage', async ({page}) => {
        await page.goto('/');
        const modal = page.getByRole('dialog');
        await expect(page.getByText("Gaming Mouse - $29.99")).toBeVisible();
        await expect(modal).not.toBeVisible();
    })
    test('delete a product', async ({page}) => {
        await page.goto('/');
        const modal = page.getByRole('dialog');
        const deleteProdButton =  page.getByRole('button', {name: "Delete Product"});
        await deleteProdButton.click();
        await expect(modal).toBeVisible();
    })
})
