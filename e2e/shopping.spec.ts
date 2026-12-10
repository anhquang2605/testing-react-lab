import {expect, test} from '@playwright/test';
import {products, Product} from '@/components/ShoppingCart';

test.describe('Shopping Cart', () => {
    test('user adds a product to the cart and sees the correct total', async ({ page }) => {
        await page.goto('/');
        for(const product of products) {
            await expect(page.getByText(product.name)).toBeVisible();
        }
        await expect(page.getByText('Items in cart: 0')).toBeVisible();
        await page.getByRole('button', { name: 'Add to Cart', exact: true }).first().click();
        await expect(page.getByText('Items in cart: 1')).toBeVisible();
        await page.getByRole('button', { name: 'Add to Cart', exact: true }).nth(1).click();
        await expect(page.getByText('Items in cart: 2')).toBeVisible();
        const total = products[0].price + products[1].price;
        const cart = page.getByRole('region', { name: 'Shopping Cart' });
        for(const product of products.slice(0, 2)) {
            await expect(cart.getByText(`${product.name} - $${product.price.toFixed(2)}`)).toBeVisible();
        }
        await expect(page.getByText(`Total: $${total.toFixed(2)}`)).toBeVisible()
    })
})