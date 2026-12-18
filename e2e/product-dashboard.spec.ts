import {test, expect} from '@playwright/test';

test.describe('Product Dashboard test', ()=>{
    //Initial stage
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
         const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(1);
         await expect(theListItem).toHaveText('Gaming Mouse');
         await expect(theListItem).toHaveText('Accessories');
         await expect(theListItem).toHaveText('$29.99');
         await expect(theListItem).toHaveText('stock 15');
    })
})
/* 
test('', async({page}) => {
        
})
*/