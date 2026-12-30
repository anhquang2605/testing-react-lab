# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-dashboard.spec.ts >> Product Dashboard test >> Gaming item should be in the cart
- Location: e2e\product-dashboard.spec.ts:15:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByRole('region', { name: 'Product List' }).getByRole('listitem').first()
Expected: "Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15"
Received: "Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15EditDelete"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByRole('region', { name: 'Product List' }).getByRole('listitem').first() with timeout 5000ms
  - waiting for getByRole('region', { name: 'Product List' }).getByRole('listitem').first()
    13 × locator resolved to <li>…</li>
       - unexpected value "Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15EditDelete"

```

```yaml
- listitem:
  - heading "Gaming Mouse" [level=3]
  - paragraph: "Category: Accessories"
  - paragraph: "Price: $29.99"
  - paragraph: "Stock: 15"
  - button "Edit"
  - button "Delete"
```

# Test source

```ts
  1   | import {test, expect, Locator} from '@playwright/test';
  2   | 
  3   | test.describe('Product Dashboard test', ()=>{
  4   |     test('Initial stage', async({page}) => {
  5   |         await page.goto('/dashboard');
  6   |         const heading = page.getByRole('heading', {name: "Product Management Dashboard"});
  7   |         await expect (heading).toBeVisible();
  8   |     })
  9   |     test('Should have 4 product initially', async({page}) => {
  10  |          await page.goto('/dashboard');
  11  |          await expect(page.getByText('Total Products: 4')).toBeVisible();
  12  |          const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  13  |          await expect(theList).toHaveCount(4);
  14  |     })
  15  |     test('Gaming item should be in the cart', async({page})=>{
  16  |          await page.goto('/dashboard');
  17  |          const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(0);
> 18  |          await expect(theListItem).toHaveText('Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15');
      |                                    ^ Error: expect(locator).toHaveText(expected) failed
  19  |     })
  20  | })
  21  | test.describe("Product catergory and filtering and search test", () => {
  22  |     test('search for gaming mouse', async({page})=>{
  23  |         await page.goto('/dashboard');
  24  |         const searchInput = page.getByLabel(/search products/i);
  25  |         await searchInput.fill('Gaming Mouse');
  26  |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  27  |         await expect(theList).toHaveCount(1);
  28  |     })
  29  |     test('search using lower case "mouse"', async({page}) => {
  30  |         await page.goto('/dashboard');
  31  |         const searchInput = page.getByLabel(/search products/i);
  32  |         await searchInput.fill('Gaming');
  33  |         const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(0);
  34  |         await expect(theListItem).toHaveText(/gaming mouse/i);
  35  |     })
  36  |     test('search non existence product, should show no result', async({page}) => {
  37  |         await page.goto('/dashboard');
  38  |         const searchInput = page.getByLabel(/search products/i);
  39  |         await searchInput.fill('Your Mom');
  40  |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  41  |         await expect(theList).toHaveCount(0);
  42  |     })
  43  |     test("Select Eletronics, should get all electronics products", async({page}) => {
  44  |         await page.goto('/dashboard');
  45  |         const selector = page.getByLabel(/filter by category/i);
  46  |         await selector.selectOption('Electronics');
  47  |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  48  |         await expect(theList).toHaveCount(2);
  49  |     })
  50  |     test("Select Accessories and search term 'Mouse', should get all electronics products", async({page}) => {
  51  |         await page.goto('/dashboard');
  52  |         const searchInput = page.getByLabel(/search products/i);
  53  |         await searchInput.fill('Mouse');
  54  |         const selector = page.getByLabel(/filter by category/i);
  55  |         await selector.selectOption('Accessories');
  56  |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  57  |         await expect(theList).toHaveCount(1);
  58  |         await expect(theList.nth(0)).toHaveText(/gaming mouse/i);
  59  |     })
  60  | })
  61  | test.describe('Add Product Form', () => {
  62  |     //Excercise
  63  |     test('add product flow', async({page}) => {
  64  |         await page.goto('/dashboard');
  65  |         const productNameInput = page.getByLabel('Product Name:');
  66  |         const productCategoryInput = page.getByLabel('Category:', {exact: true});
  67  |         const stockInput = page.getByLabel("Stock:");
  68  |         const priceInput = page.getByLabel("Price:");
  69  |         const addButton = page.getByRole('button',{name:"Add product"});
  70  |         const searchField = page.getByLabel(/search products:/i);
  71  |         await productNameInput.fill('Wireless Webcam');
  72  |         await stockInput.fill('10');
  73  |         await priceInput.fill('39.99');
  74  |         await productCategoryInput.selectOption('Electronics')
  75  |         await addButton.click();
  76  |         await expect(page.locator('#total-product-no')).toHaveText('Total Products: 5');
  77  |         await searchField.fill("Webcam");
  78  |         const theList = page.getByRole('region', {name: /product list/i}).getByRole('listitem');
  79  |         const theItem = theList.nth(0);
  80  |         await expect(theList).toHaveCount(1);
  81  |         await expect(theItem).toHaveText(/Webcam/i);
  82  |     })
  83  | });
  84  | test.describe('Edit Product', () => {
  85  |     test('Test 1 — Edit buttons visibility', async({page})=>{
  86  |         await page.goto('/dashboard');
  87  |         const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
  88  |         const count = await theList.count();
  89  |         await expect(theList).toHaveCount(4);
  90  |         for(let i = 0; i < count; i+=1 ){
  91  |             const theItem = theList.nth(i);
  92  |             const theButton = theItem.getByRole('button', {name:'Edit'})
  93  |             await expect(theButton).toBeVisible();
  94  |         }
  95  |     })
  96  |     test('Test 2 — Edit form initial values', async({page})=>{
  97  |         await page.goto('/dashboard');
  98  |         const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
  99  |         const item = searchForItem('Gaming Mouse', theList);
  100 |         const theEditButton = item.getByRole("button",{name:"Edit"});
  101 |         await expect(theEditButton).toBeVisible();
  102 |         await theEditButton.click();
  103 |         const form = page.locator('#edit-product-form');
  104 |         const theNameField = form.getByLabel('Product Name:');
  105 |         const thePriceField = form.getByLabel('Price:');
  106 |         const theCategoryField = form.getByLabel('Category:')
  107 |         const theStockField = form.getByLabel("Stock:");
  108 |         await expect(theNameField).toHaveValue(/Gaming Mouse/);
  109 |         await expect(thePriceField).toHaveValue(/29.99/);
  110 |         await expect(theCategoryField).toHaveValue(/Accessories/);
  111 |         await expect(theStockField).toHaveValue(/15/);
  112 |         await expect(form).toBeVisible();
  113 |     })
  114 |     test('Test 3 — Successfully update a product', async({page})=>{
  115 |         await page.goto('/dashboard');
  116 |         const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
  117 |         const item = searchForItem('Gaming Mouse', theList);
  118 |         const theEditButton = item.getByRole("button",{name:"Edit"});
```