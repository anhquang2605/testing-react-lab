import {test, expect} from '@playwright/test';

test.describe('Product List E2E Tests', () => {
    test('should display products fetched from the API', async ({page}) => {
        await page.goto('/');
        await page.route('**/api/products', async (route) => {
            const jsonResponse = {
                products: [
                    { id: 1, name: 'Gaming Mouse', price: 29.99 },
                    { id: 2, name: 'Mechanical Keyboard', price: 79.99 },
                ],
            };
            await route.fulfill({
                body: JSON.stringify(jsonResponse),
                contentType: 'application/json',
                status: 200,
            });
        });
    });
});