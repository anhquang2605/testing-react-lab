import {test, expect} from '@playwright/test'

test.describe('Product form test', () => {
    test('Initial', async({page}) => {
        await page.goto('/');
        const inputName = page.getByLabel('Product Name');
        await expect(inputName).toBeEmpty();
        const theStatusBox = page.getByRole('status');
        await expect(theStatusBox).not.toBeVisible();
    })
    test('Empty product name sent', async({page}) => {
        await page.goto('/');
        const inputName = page.getByLabel('Product Name');
        await expect(inputName).toBeEmpty();
        const addProdBtn = page.getByRole('button', {name:'Add Product'});
        await addProdBtn.click();
        const theStatusBox = page.getByRole('alert');
        await expect(theStatusBox).toBeVisible();
        await expect(theStatusBox).toHaveText('Product name is required.');
    })
})

/* 
test('Initial', async({page}) => {
    
})
*/