# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-dashboard.spec.ts >> Product catergory and filtering and search test >> Select Eletronics, should get all electronics products
- Location: e2e\product-dashboard.spec.ts:43:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByRole('region', { name: 'Product List' }).getByRole('listitem')
Expected: 2
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" getByRole('region', { name: 'Product List' }).getByRole('listitem') with timeout 5000ms
  - waiting for getByRole('region', { name: 'Product List' }).getByRole('listitem')
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - heading "Product Management Dashboard" [level=1] [ref=e3]
    - generic [ref=e4]:
      - heading "Add New Product" [level=2] [ref=e5]
      - text: "Product Name:"
      - textbox "Product Name:" [ref=e6]
      - text: "Category:"
      - combobox "Category:" [ref=e7]:
        - option "Accessories" [selected]
        - option "Electronics"
      - text: "Price:"
      - spinbutton "Price:" [ref=e8]
      - text: "Stock:"
      - spinbutton "Stock:" [ref=e9]
      - button "Add Product" [ref=e10]
    - generic [ref=e11]:
      - text: "Search Products:"
      - textbox "Search Products:" [ref=e12]:
        - /placeholder: Search by product name...
      - text: "Filter by Category:"
      - combobox "Filter by Category:" [ref=e13]:
        - option "All Categories"
        - option "Accessories"
        - option "Electronics" [selected]
    - paragraph [ref=e14]: "Total Products: 4"
    - paragraph [ref=e15]: Showing 0 products
    - region "Product List" [ref=e16]:
      - heading "Products" [level=2] [ref=e17]
      - list
  - button "Open Next.js Dev Tools" [ref=e23] [cursor=pointer]
  - alert [ref=e27]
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
  18  |          await expect(theListItem).toHaveText('Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15');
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
> 48  |         await expect(theList).toHaveCount(2);
      |                               ^ Error: expect(locator).toHaveCount(expected) failed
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
  102 |     })
  103 |     test('Test 3 — Successfully update a product', async({page})=>{
  104 |         await page.goto('/dashboard');
  105 |         const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
  106 |         const item = searchForItem('Gaming Mouse', theList);
  107 |         const theEditButton = item.getByRole("button",{name:"Edit"});
  108 |         await expect(theEditButton).toBeVisible();
  109 |         await theEditButton.click();
  110 |         const form = page.locator('#edit-product-form');
  111 |         const theNameField = form.getByLabel('Product Name:');
  112 |         const thePriceField = form.getByLabel('Price:');
  113 |         const saveBtn = form.getByRole('button', {name:'Save Changes'});
  114 |         await theNameField.fill("Wireless Gaming Mouse");
  115 |         await thePriceField.fill("34.99");
  116 |         await saveBtn.click();
  117 |         const theListContainer = page.getByRole('region', {name: /product list/i});
  118 |         const items = theListContainer.getByRole('listitem');
  119 |         const theItem = items.first();
  120 |         await expect(theItem).toHaveText(/Wireless Gaming MouseCategory: AccessoriesPrice: \$34.99Stock: 15/);
  121 |         await expect(theItem).not.toHaveText(/Gaming MouseCategory: AccessoriesPrice: \$29.99Stock: 15/)
  122 |     });
  123 |     test('Test 4 — Cancelling update a product', async({page})=>{
  124 |         await page.goto('/dashboard');
  125 |         const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
  126 |         const item = searchForItem('Gaming Mouse', theList);
  127 |         const theEditButton = item.getByRole("button",{name:"Edit"});
  128 |         await expect(theEditButton).toBeVisible();
  129 |         await theEditButton.click();
  130 |         const form = page.locator('#edit-product-form');
  131 |         const theNameField = form.getByLabel('Product Name:');
  132 |         const cancelBtn = form.getByRole('button', {name:'Cancel'});
  133 |         await theNameField.fill("Temporary Product");
  134 |         await cancelBtn.click();
  135 |         const theListContainer = page.getByRole('region', {name: /product list/i});
  136 |         const items = theListContainer.getByRole('listitem');
  137 |         const theItem = items.first();
  138 |         await expect(form).not.toBeVisible();
  139 |         await expect(theItem).toHaveText(/Gaming MouseCategory: AccessoriesPrice: \$29.99Stock: 15/)
  140 |     })
  141 |     test('Test 5 — Successfully update a product', async({page})=>{
  142 |         await page.goto('/dashboard');
  143 |         const theList = page.getByRole('region', {name:"Product List"}).getByRole('listitem');
  144 |         const item = searchForItem('Gaming Mouse', theList);
  145 |         const theEditButton = item.getByRole("button",{name:"Edit"});
  146 |         await expect(theEditButton).toBeVisible();
  147 |         await theEditButton.click();
  148 |         const form = page.locator('#edit-product-form');
```