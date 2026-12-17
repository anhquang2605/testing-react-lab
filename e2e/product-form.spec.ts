import {test, expect} from '@playwright/test'

test.describe('Product form test', () => {
    test('Initial', async({page}) => {
        await page.goto('/');
        const inputName = page.getByLabel('Product Name');
        await expect(inputName).toBeEmpty();
        const theStatusBox = page.getByRole('status');
        await expect(theStatusBox).not.toBeVisible();
    })
    test('Empty product name send', async({page}) => {
        await page.goto('/');
        const inputName = page.getByLabel('Product Name');
        await expect(inputName).toBeEmpty();
        const addProdBtn = page.getByRole('button', {name:'Add Product'});
        await addProdBtn.click();
       await expect(page.getByText('Product name is required.')).toBeVisible();
    })    
    test('Enter product name send', async({page}) => {
        await page.goto('/');
        const inputName = page.getByLabel('Product Name');
        await inputName.fill("Gaming Mouse");
        const addProdBtn = page.getByRole('button', {name:'Add Product'});
        await addProdBtn.click();
        const theStatusBox = page.getByRole('status');
        await expect(theStatusBox).toBeVisible();
        await expect(theStatusBox).toHaveText('Product "Gaming Mouse" added successfully.');
        //verify input is cleared
        await expect(inputName).toBeEmpty();
    })
    test('Enter empty spaces', async({page})=> {
         await page.goto('/');
        const inputName = page.getByLabel('Product Name');
        await inputName.fill("             ");
        const addProdBtn = page.getByRole('button', {name:'Add Product'});
        await addProdBtn.click();
          await expect(page.getByText('Product name is required.')).toBeVisible();
    })
})

/* 
test('Initial', async({page}) => {
    
})
*/