import {test, expect} from '@playwright/test';
test.describe('Product filtering tests', () => {
    //Test 1: Initial product list
    test('Product filtering test', async ({ page }) => {
        await page.goto('/');
        const heading = await page.locator('h1');
        await expect(heading).toHaveText('Product Catalog');
        const selector = await page.getByLabel('Category');
        await expect(selector).toHaveValue('all');
        const productList = page.locator('#product-list');
        await expect(productList).toHaveCount(5);
        //await expect(productList).toHaveText('Gaming Mouse - $29.99');
    })
})
