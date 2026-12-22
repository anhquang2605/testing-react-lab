# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-dashboard.spec.ts >> Add Product Form >> add product flow
- Location: e2e\product-dashboard.spec.ts:63:5

# Error details

```
Error: locator.selectOption: Error: strict mode violation: getByLabel(/category:/i) resolved to 2 elements:
    1) <select id="product-category">…</select> aka getByLabel('Category:', { exact: true })
    2) <select id="category">…</select> aka getByLabel('Filter by Category:')

Call log:
  - waiting for getByLabel(/category:/i)

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
      - spinbutton "Price:" [active] [ref=e8]: "39.99"
      - text: "Stock:"
      - spinbutton "Stock:" [ref=e9]
      - button "Add Product" [ref=e10]
    - generic [ref=e11]:
      - text: "Search Products:"
      - textbox "Search Products:" [ref=e12]:
        - /placeholder: Search by product name...
      - text: "Filter by Category:"
      - combobox "Filter by Category:" [ref=e13]:
        - option "All Categories" [selected]
        - option "Accessories"
        - option "Electronics"
    - paragraph [ref=e14]: "Total Products: 4"
    - paragraph [ref=e15]: Showing 4 products
    - region "Product List" [ref=e16]:
      - heading "Products" [level=2] [ref=e17]
      - list [ref=e18]:
        - listitem [ref=e19]:
          - heading "Gaming Mouse" [level=3] [ref=e20]
          - paragraph [ref=e21]: "Category: Accessories"
          - paragraph [ref=e22]: "Price: $29.99"
          - paragraph [ref=e23]: "Stock: 15"
        - listitem [ref=e24]:
          - heading "Mechanical Keyboard" [level=3] [ref=e25]
          - paragraph [ref=e26]: "Category: Accessories"
          - paragraph [ref=e27]: "Price: $79.99"
          - paragraph [ref=e28]: "Stock: 8"
        - listitem [ref=e29]:
          - heading "Gaming Headset" [level=3] [ref=e30]
          - paragraph [ref=e31]: "Category: Electronics"
          - paragraph [ref=e32]: "Price: $59.99"
          - paragraph [ref=e33]: "Stock: 12"
        - listitem [ref=e34]:
          - heading "USB Microphone" [level=3] [ref=e35]
          - paragraph [ref=e36]: "Category: Electronics"
          - paragraph [ref=e37]: "Price: $49.99"
          - paragraph [ref=e38]: "Stock: 5"
  - button "Open Next.js Dev Tools" [ref=e44] [cursor=pointer]
  - alert [ref=e48]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test.describe('Product Dashboard test', ()=>{
  4  |     test('Initial stage', async({page}) => {
  5  |         await page.goto('/dashboard');
  6  |         const heading = page.getByRole('heading', {name: "Product Management Dashboard"});
  7  |         await expect (heading).toBeVisible();
  8  |     })
  9  |     test('Should have 4 product initially', async({page}) => {
  10 |          await page.goto('/dashboard');
  11 |          await expect(page.getByText('Total Products: 4')).toBeVisible();
  12 |          const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  13 |          await expect(theList).toHaveCount(4);
  14 |     })
  15 |     test('Gaming item should be in the cart', async({page})=>{
  16 |          await page.goto('/dashboard');
  17 |          const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(0);
  18 |          await expect(theListItem).toHaveText('Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15');
  19 |     })
  20 | })
  21 | test.describe("Product catergory and filtering and search test", () => {
  22 |     test('search for gaming mouse', async({page})=>{
  23 |         await page.goto('/dashboard');
  24 |         const searchInput = page.getByLabel(/search products/i);
  25 |         await searchInput.fill('Gaming Mouse');
  26 |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  27 |         await expect(theList).toHaveCount(1);
  28 |     })
  29 |     test('search using lower case "mouse"', async({page}) => {
  30 |         await page.goto('/dashboard');
  31 |         const searchInput = page.getByLabel(/search products/i);
  32 |         await searchInput.fill('Gaming');
  33 |         const theListItem = page.getByRole('region', {name: 'Product List'}).getByRole('listitem').nth(0);
  34 |         await expect(theListItem).toHaveText(/gaming mouse/i);
  35 |     })
  36 |     test('search non existence product, should show no result', async({page}) => {
  37 |         await page.goto('/dashboard');
  38 |         const searchInput = page.getByLabel(/search products/i);
  39 |         await searchInput.fill('Your Mom');
  40 |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  41 |         await expect(theList).toHaveCount(0);
  42 |     })
  43 |     test("Select Eletronics, should get all electronics products", async({page}) => {
  44 |         await page.goto('/dashboard');
  45 |         const selector = page.getByLabel(/filter by category/i);
  46 |         await selector.selectOption('Electronics');
  47 |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  48 |         await expect(theList).toHaveCount(2);
  49 |     })
  50 |     test("Select Accessories and search term 'Mouse', should get all electronics products", async({page}) => {
  51 |         await page.goto('/dashboard');
  52 |         const searchInput = page.getByLabel(/search products/i);
  53 |         await searchInput.fill('Mouse');
  54 |         const selector = page.getByLabel(/filter by category/i);
  55 |         await selector.selectOption('Accessories');
  56 |         const theList = page.getByRole('region', {name: 'Product List'}).getByRole('listitem');
  57 |         await expect(theList).toHaveCount(1);
  58 |         await expect(theList.nth(0)).toHaveText(/gaming mouse/i);
  59 |     })
  60 | })
  61 | test.describe('Add Product Form', () => {
  62 |     //Excercise
  63 |     test('add product flow', async({page}) => {
  64 |         page.goto('/dashboard');
  65 |         const productNameInput = page.getByLabel(/product name:/i);
  66 |         const productCategoryInput = page.getByLabel(/category:/i);
  67 |         const stockInput = page.getByLabel(/stock:/i);
  68 |         const priceInput = page.getByLabel(/price:/i);
  69 |         const addButton = page.getByRole('button',{name:/add product/i});
  70 |         const searchField = page.getByLabel(/search products:/i);
  71 |         await productNameInput.fill('Wireless Webcam');
  72 |         await stockInput.fill('10');
  73 |         await priceInput.fill('39.99');
> 74 |         await productCategoryInput.selectOption('Electronics');
     |                                    ^ Error: locator.selectOption: Error: strict mode violation: getByLabel(/category:/i) resolved to 2 elements:
  75 |         await addButton.click();
  76 |         await searchField.fill("Webcam");
  77 |         const theList = page.getByRole('region', {name: /product list/i}).getByRole('listitem');
  78 |         const theItem = theList.nth(0);
  79 |         await expect(theList).toHaveCount(1);
  80 |         await expect(theItem).toHaveText(/Webcam/i);
  81 |     })
  82 | });
```