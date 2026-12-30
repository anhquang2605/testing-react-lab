import {test, expect, Locator} from '@playwright/test';

test.describe('Product Dashboard test', ()=>{
    test('Initial stage', async({page}) => {
        await page.goto('/dashboard');
        const heading = page.getByRole('heading', {name: "Product Management Dashboard"});
        await expect (heading).toBeVisible();
    })
    test('Should have 4 product initially', async({page}) => {
         await page.goto('/dashboard');
         await expect(page.getByText('Total Products: 4')).toBeVisible();
         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
         await expect(theList).toHaveCount(4);
    })
    test('Gaming item should be in the cart', async({page})=>{
         await page.goto('/dashboard');
         const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(0);
         await expect(theListItem).toHaveText('Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15');
    })
})
test.describe("Product catergory and filtering and search test", () => {
    test('search for gaming mouse', async({page})=>{
        await page.goto('/dashboard');
        const searchInput = page.getByLabel(/search products/i);
        await searchInput.fill('Gaming Mouse');
        const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
        await expect(theList).toHaveCount(1);
    })
    test('search using lower case "mouse"', async({page}) => {
        await page.goto('/dashboard');
        const searchInput = page.getByLabel(/search products/i);
        await searchInput.fill('Gaming');
        const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(0);
        await expect(theListItem).toHaveText(/gaming mouse/i);
    })
    test('search non existence product, should show no result', async({page}) => {
        await page.goto('/dashboard');
        const searchInput = page.getByLabel(/search products/i);
        await searchInput.fill('Your Mom');
        const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
        await expect(theList).toHaveCount(0);
    })
    test("Select Eletronics, should get all electronics products", async({page}) => {
        await page.goto('/dashboard');
        const selector = page.getByLabel(/filter by category/i);
        await selector.selectOption('Electronics');
        const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
        await expect(theList).toHaveCount(2);
    })
    test("Select Accessories and search term 'Mouse', should get all electronics products", async({page}) => {
        await page.goto('/dashboard');
        const searchInput = page.getByLabel(/search products/i);
        await searchInput.fill('Mouse');
        const selector = page.getByLabel(/filter by category/i);
        await selector.selectOption('Accessories');
        const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
        await expect(theList).toHaveCount(1);
        await expect(theList.nth(0)).toHaveText(/gaming mouse/i);
    })
})
test.describe('Add Product Form', () => {
    //Excercise
    test('add product flow', async({page}) => {
        await page.goto('/dashboard');
        const productNameInput = page.getByLabel('Product Name:');
        const productCategoryInput = page.getByLabel('Category:', {exact: true});
        const stockInput = page.getByLabel("Stock:");
        const priceInput = page.getByLabel("Price:");
        const addButton = page.getByRole('button',{name:"Add product"});
        const searchField = page.getByLabel(/search products:/i);
        await productNameInput.fill('Wireless Webcam');
        await stockInput.fill('10');
        await priceInput.fill('39.99');
        await productCategoryInput.selectOption('Electronics')
        await addButton.click();
        await expect(page.locator('#total-product-no')).toHaveText('Total Products: 5');
        await searchField.fill("Webcam");
        const theList = page.getByRole('region', {name: /product list/i}).getByRole('listitem');
        const theItem = theList.nth(0);
        await expect(theList).toHaveCount(1);
        await expect(theItem).toHaveText(/Webcam/i);
    })
});
test.describe('Edit Product', () => {
    test('Test 1 — Edit buttons visibility', async({page})=>{
        await page.goto('/dashboard');
        const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
        const count = await theList.count();
        await expect(theList).toHaveCount(4);
        for(let i = 0; i < count; i+=1 ){
            const theItem = theList.nth(i);
            const theButton = theItem.getByRole('button', {name:'Edit'})
            await expect(theButton).toBeVisible();
        }
    })
    test('Test 2 — Edit form initial values', async({page})=>{
        await page.goto('/dashboard');
        const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
        const item = searchForItem('Gaming Mouse', theList);
        const theEditButton = item.getByRole("button",{name:"Edit"});
        await expect(theEditButton).toBeVisible();
        await theEditButton.click();
        const form = page.locator('#edit-product-form');
        const theNameField = form.getByLabel('Product Name:');
        const thePriceField = form.getByLabel('Price:');
        const theCategoryField = form.getByLabel('Category:')
        const theStockField = form.getByLabel("Stock:");
        await expect(theNameField).toHaveValue(/Gaming Mouse/);
        await expect(thePriceField).toHaveValue(/29.99/);
        await expect(theCategoryField).toHaveValue(/Accessories/);
        await expect(theStockField).toHaveValue(/15/);
        await expect(form).toBeVisible();
    })
    test('Test 3 — Successfully update a product', async({page})=>{
        await page.goto('/dashboard');
        const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
        const item = searchForItem('Gaming Mouse', theList);
        const theEditButton = item.getByRole("button",{name:"Edit"});
        await expect(theEditButton).toBeVisible();
        await theEditButton.click();
        const form = page.locator('#edit-product-form');
        const theNameField = form.getByLabel('Product Name:');
        const thePriceField = form.getByLabel('Price:');
        const saveBtn = form.getByRole('button', {name:'Save Changes'});
        await theNameField.fill("Wireless Gaming Mouse");
        await thePriceField.fill("34.99");
        await saveBtn.click();
        const theListContainer = page.getByRole('region', {name: /product list/i});
        const items = theListContainer.getByRole('listitem');
        const theItem = items.first();
        await expect(theItem).toHaveText(/Wireless Gaming MouseCategory: AccessoriesPrice: \$34.99Stock: 15/);
        await expect(theItem).not.toHaveText(/Gaming MouseCategory: AccessoriesPrice: \$29.99Stock: 15/)
    });
    test('Test 4 — Cancelling update a product', async({page})=>{
        await page.goto('/dashboard');
        const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
        const item = searchForItem('Gaming Mouse', theList);
        const theEditButton = item.getByRole("button",{name:"Edit"});
        await expect(theEditButton).toBeVisible();
        await theEditButton.click();
        const form = page.locator('#edit-product-form');
        const theNameField = form.getByLabel('Product Name:');
        const cancelBtn = form.getByRole('button', {name:'Cancel'});
        await theNameField.fill("Temporary Product");
        await cancelBtn.click();
        const theListContainer = page.getByRole('region', {name: /product list/i});
        const items = theListContainer.getByRole('listitem');
        const theItem = items.first();
        await expect(form).not.toBeVisible();
        await expect(theItem).toHaveText(/Gaming MouseCategory: AccessoriesPrice: \$29.99Stock: 15/)
    })
    test('Test 5 — Successfully update a product', async({page})=>{
        await page.goto('/dashboard');
        const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
        const item = searchForItem('Gaming Mouse', theList);
        const theEditButton = item.getByRole("button",{name:"Edit"});
        await expect(theEditButton).toBeVisible();
        await theEditButton.click();
        const form = page.locator('#edit-product-form');
        const theNameField = form.getByLabel('Product Name:');
        const saveBtn = form.getByRole('button', {name:'Save Changes'});
        await theNameField.fill("Wireless Gaming Mouse");
        await saveBtn.click();
        const theSearchInput = page.getByLabel('Search Products:');
        await theSearchInput.fill('Wireless Gaming Mouse');
        const theListContainer = page.getByRole('region', {name: /product list/i});
        const items = theListContainer.getByRole('listitem');
        const theItem = items.first();
        await expect(items).toHaveCount(1);
        await expect(theItem).toHaveText(/Wireless Gaming MouseCategory: AccessoriesPrice: \$29.99Stock: 15/);
    });
});
test.describe('Delete products', () => {
    test('Delete visibility', async({page}) => {
        await page.goto('/dashboard');
        const theListItems = page.getByRole('region', {
            name: 'Product List'
        }).getByRole('listitem');
        await expect(theListItems).toHaveCount(4);
        const count = await theListItems.count();
        for(let i = 0; i < count; i+=1){
            let item = theListItems.nth(i);
            await expect(item).toHaveText(/Delete/);
        }
    })
    test('Confirmation dialog', async({page}) => {
         await page.goto('/dashboard');
        const theListItems = page.getByRole('region', {
            name: 'Product List'
        }).getByRole('listitem');
        const gamingMouse = theListItems.first();
        const deleteButton = gamingMouse.getByRole('button', {
            name: "Delete"
        })
        await deleteButton.click();
        const deleteForm = page.locator('#delete-confirmation');
        const deleteConfirmBtn = deleteForm.getByRole('button',{
            name: "Confirm Delete"
        })
        const deleteCancelBtn = deleteForm.getByRole('button',{
            name: "Cancel Delete"
        })
        await expect(deleteForm).toBeVisible();
        await expect(deleteForm).toHaveText(/Gaming Mouse/);
        await expect(deleteCancelBtn).toBeVisible();
        await expect(deleteConfirmBtn).toBeVisible();
    })
    test('Delete Successfull', async({page}) => {
         await page.goto('/dashboard');
        let theListItems = page.getByRole('region', {
            name: 'Product List'
        }).getByRole('listitem');
        const gamingMouse = theListItems.first();
        const deleteButton = gamingMouse.getByRole('button', {
            name: "Delete"
        })
        await deleteButton.click();
        const deleteForm = page.locator('#delete-confirmation');
        const deleteConfirmBtn = deleteForm.getByRole('button',{
            name: "Confirm Delete"
        })
        await deleteConfirmBtn.click();
       /*  for(let i = 0; i < count; i+=1){
            let item = theListItems.nth(i);
             await expect(item).not.toHaveText('Gaming Mouse');
        }
       
        await expect(page.locator('#showing-product-no')).toHaveText('Showing 3 products');
        await expect(page.getByRole('status')).toHaveText('Gaming Mouse deleted successfully') */
    })
})
const searchForItem = (name:string, listItem: Locator) => {
   return listItem.filter({hasText: name})
}