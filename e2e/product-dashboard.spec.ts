import {test, expect} from '@playwright/test';

test.describe('Product Dashboard test', ()=>{
    //Initial stage
    test('Initial stage', async({page}) => {
        await page.goto('/dashboard');
        const heading = page.getByRole('heading', {name: "Product Management Dashboard"});
        expect (heading).toBeVisible();
    })
})
/* 
test('', async({page}) => {
        
})
*/