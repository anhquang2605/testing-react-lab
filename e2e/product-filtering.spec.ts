import {test, expect} from '@playwright/test';
test.describe('Product filtering tests', () => {
    //Test 1: Initial product list
    test('Product filtering test', async ({ page }) => {
        await page.goto('/');
        const heading = await page.getByRole('heading', { name: 'Product Catalog' });
        await expect(heading).toHaveText('Product Catalog');
        const selector = await page.getByLabel('Category');
        await expect(selector).toHaveValue('all');
        const productList = page.locator('#product-list').getByRole('listitem');
        await expect(productList).toHaveCount(5);
        //await expect(productList).toHaveText('Gaming Mouse - $29.99');
    })
    //Test 2: Filter products by category accessories
    test('Filter products by category accessories', async ({ page }) => {
        await page.goto('/');
        const selector = await page.getByLabel('Category');
        await selector.selectOption('accessories');
        const productList = page.locator('#product-list').getByRole('listitem');
        await expect(productList).toHaveCount(2);
        await expect(productList.first()).toHaveText('Gaming Mouse - $29.99');
        await expect(productList.last()).toHaveText('Mechanical Keyboard - $79.99');
    })
    //Test 3: Filter products by category electronics
    test('Filter products by category electronics', async ({ page }) => {
        await page.goto('/');
        const selector = await page.getByLabel('Category');
        await selector.selectOption('electronics');
        const productList = page.locator('#product-list').getByRole('listitem');
        await expect(productList).toHaveCount(3);
        await expect(productList.first()).toHaveText('Gaming Headset - $59.99');
        await expect(productList.nth(1)).toHaveText('USB Microphone - $49.99');
        await expect(productList.last()).toHaveText('Webcam - $89.99');
    })
    //Test 4: Filter products by category all
    test('Reset filter to show all products', async ({ page }) => {
        await page.goto('/');
        const selector = await page.getByLabel('Category');
        await selector.selectOption('electronics');
        await selector.selectOption('all');
        const productList = page.locator('#product-list').getByRole('listitem');
        await expect(productList).toHaveCount(5);
    })
})
