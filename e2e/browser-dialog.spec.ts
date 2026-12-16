import {expect, test} from '@playwright/test';

test.describe('testing browser-dialog', () => {
    test('Test alert dialog', async ({page})=>{
        await page.goto('/');
        const alertButton = page.getByRole('button',{name: 'Show Alert'});
        await alertButton.click();
        page.on('dialog', async(dialog) => {
            console.log(dialog.message);
            console.log(dialog.type);
            await dialog.accept();
        })
        await alertButton.click();
    })
    test('Test confirmation dialog', async({page}) =>{
        await page.goto('/');
        const confirmButton = page.getByRole('button',{name: 'Show Confirm'});
        page.on('dialog', async(dialog) => {
            await dialog.accept();
            await expect(page.getByRole('status')).toHaveText('You confirmed the action.')
        })
        await confirmButton.click();
    })
    test('Test dimissing dialog', async({page}) => {
        await page.goto('/');
        const confirmButton = page.getByRole('button',{name: 'Show Confirm'});
        page.on('dialog', async(dialog) => {
            await dialog.dismiss();
            await expect(page.getByRole('status')).toHaveText('You cancelled the action.')
        })
        await confirmButton.click();
    })
    test('Test enter prompt dialog', async({page}) => {
        await page.goto('/');
        const confirmButton = page.getByRole('button',{name: 'Show Prompt'});
        page.on('dialog', async(dialog) => {
            await dialog.accept('Alex');
            await expect(page.getByRole('status')).toHaveText('Hello, Alex!')
        })
        await confirmButton.click();
    })
    test('Test cancel prompt dialog', async({page}) => {
        await page.goto('/');
        const confirmButton = page.getByRole('button',{name: 'Show Prompt'});
        page.on('dialog', async(dialog) => {
            await dialog.dismiss();
            await expect(page.getByRole('status')).toHaveText('No name was provided.')
        })
        await confirmButton.click();
    })
})