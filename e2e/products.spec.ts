import {test, expect, Page} from '@playwright/test';
const MOCK_PRODUCTS = [
    { id: 1, name: 'Gaming Mouse', price: 29.99 },
    { id: 2, name: 'Mechanical Keyboard', price: 79.99 },
];
test.describe('Product List E2E Tests', () => {
    //Test 1: Successful API response
    test('should display products fetched from the API', async ({page}) => {
        await page.goto('/');
        await mockAPIPost(page);
        for (const product of MOCK_PRODUCTS) {
            await expect(page.getByText(product.name)).toBeVisible();
            await expect(page.getByText(`$${product.price.toFixed(2)}`)).toBeVisible();
        }
    });
});

const mockAPIPost = async (page: Page) => {
     await page.route('**/api/products', async (route) => {
            const jsonResponse = {
                products: MOCK_PRODUCTS,
            };
            await route.fulfill({
                body: JSON.stringify(jsonResponse),
                contentType: 'application/json',
                status: 200,
            });
    });
}