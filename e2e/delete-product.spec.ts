import {test, expect} from '@playwright/test'

test.describe('Delete Product Test', () => {
    test('initial stage', async ({page}) => {
        await page.goto('/');
        const modal = page.getByRole('dialog');
        await expect(page.getByText("Gaming Mouse - $29.99")).toBeVisible();
        await expect(modal).not.toBeVisible();
    })
    test('click delete a product', async ({page}) => {
        await page.goto('/');
        const modal = page.getByRole('dialog');
        const deleteProdButton =  page.getByRole('button', {name: "Delete Product"});
        await deleteProdButton.click();
        await expect(modal).toBeVisible();
    })
    test('click delete a product, then cancel', async ({page}) => {
        await page.goto('/');
        const modal = page.getByRole('dialog');
        const deleteProdButton =  page.getByRole('button', {name: "Delete Product"});
        await deleteProdButton.click();
        await expect(modal).toBeVisible();
        const cancelButton = modal.getByRole('button', {name:"Cancel"});
        await cancelButton.click();
        await expect(modal).not.toBeVisible();
        await expect(page.getByText("Gaming Mouse - $29.99")).toBeVisible();
    })
})
