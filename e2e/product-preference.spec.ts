import {test, expect} from '@playwright/test';
import {products} from '@/src/components/ProductPreferences';
test.describe('Product Preferences', () => {
    //Test 1 — Initial state
    test('should filter products by features', async ({ page }) => {
        await page.goto('/');
        const heading = page.getByRole('heading', { name: 'Product Preferences' });
        await expect(heading).toBeVisible();
        const gamingCheckbox = page.getByLabel('Gaming');
        const wirelessCheckbox = page.getByLabel('Wireless');
        await expect(gamingCheckbox).not.toBeChecked();
        await expect(wirelessCheckbox).not.toBeChecked();
        const defaultRadio = page.getByRole('radio', {name: 'default'});
        await expect(defaultRadio).toBeChecked();
    })
    //Test 2 — Gaming checkboxes
    test('should filter gaming products only', async ({ page }) => {
        await page.goto('/');
        const gamingCheckbox = page.getByLabel('Gaming');
        await gamingCheckbox.check();
        const thelist = page.locator('#product-list').getByRole('listitem');
        await expect(thelist).toHaveCount(2);
        const filteredProducts = products.filter(product => product.gaming);
        for (let i = 0; i < filteredProducts.length; i++) {
            await expect(thelist.nth(i)).toHaveText(`${filteredProducts[i].name} - $${filteredProducts[i].price.toFixed(2)}`);
        }
    })
    //Test 3 - Multiple check boxes
    test('should filter out both gaming and wireless',async ({page}) => {
        await page.goto('/');
        const gamingCheckbox = page.getByLabel('Gaming');
        const wirelessCheckbox = page.getByLabel("Wireless");
        await gamingCheckbox.check();
        await wirelessCheckbox.check();
        const thelist = page.locator('#product-list').getByRole('listitem');
        const filteredProducts = products.filter(product => product.gaming && product.wireless);
        await expect(thelist).toHaveText(`${filteredProducts[0].name} - $${filteredProducts[0].price.toFixed(2)}`)
        await expect(thelist).toHaveCount(1);

    })
    //Test 4 - Unchecking a checkbox
    test('Should uncheck and check as needed', async ({page}) => {
        await page.goto('/');
        const gamingCheckbox = page.getByLabel('Gaming');
        const wirelessCheckbox = page.getByLabel("Wireless");
        await gamingCheckbox.check();
        await wirelessCheckbox.check();
        await gamingCheckbox.uncheck();
        await expect(gamingCheckbox).not.toBeChecked();
        await expect(wirelessCheckbox).toBeChecked();
        const thelist = page.locator('#product-list').getByRole('listitem');
        const filteredProducts = products.filter(product => product.wireless);
        for (let i = 0; i < filteredProducts.length; i++) {
            await expect(thelist.nth(i)).toHaveText(`${filteredProducts[i].name} - $${filteredProducts[i].price.toFixed(2)}`);
        }
    })
    //Test 5 - Radio button sorting
    test('Should arrange by increment order of price', async({page}) => {
        await page.goto('/');
        const radioButton = page.getByRole('radio', {name: 'Price: Low to High'});
        const defaultRadio = page.getByRole('radio', {name: 'Default'});
        await radioButton.check();
        await expect(radioButton).toBeChecked();
        await expect(defaultRadio).not.toBeChecked();
        const orderedProduct = [...products].sort((a,b) => a.price - b.price);
        const thelist = page.locator('#product-list').getByRole('listitem');
        for(let i = 0; i < orderedProduct.length; i += 1){
            await expect(thelist.nth(i)).toHaveText(`${orderedProduct[i].name} - $${orderedProduct[i].price.toFixed(2)}`)
        }
    })
})