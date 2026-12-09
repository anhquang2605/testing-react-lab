import {test, expect, Page} from '@playwright/test';
const MOCK_PRODUCTS = [
    { id: 1, name: 'Gaming Mouse', price: 29.99 },
    { id: 2, name: 'Mechanical Keyboard', price: 79.99 },
];
test.describe('Product List E2E Tests', () => {
    //Test 1: Successful API response
    test('should display products fetched from the API', async ({page}) => {
        await mockAPIPost(page);
        await page.goto('/');
        for (const product of MOCK_PRODUCTS) {
            await expect(page.getByText(product.name)).toBeVisible();
            await expect(page.getByText(`$${product.price.toFixed(2)}`)).toBeVisible();
        }
    });
    //Test 2: API failure
    test('should display an error message when the API fails', async ({page}) => {
        await page.route('**/api/products', async (route) => {
            await route.fulfill({
                body: JSON.stringify({ error: 'Internal Server Error' }),
                contentType: 'application/json',
                status: 500,
            });
        });
        await page.goto('/');
        await expect(page.getByText('Unable to load products.')).toBeVisible();
    });
    //Test 3: network error
    test('should display an error message when there is a network error', async ({page}) => {
        await page.route('**/api/products', async (route) => {
            await route.abort();
        });
        await page.goto('/');
        await expect(page.getByText('Unable to load products.')).toBeVisible();
    })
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