# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-dashboard.spec.ts >> Edit Product >> Test 5 — Successfully update a product
- Location: e2e\product-dashboard.spec.ts:141:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByRole('region', { name: /product list/i }).getByRole('listitem').first()
Expected pattern: /Wireless Gaming MouseCategory: AccessoriesPrice: \$34.99Stock: 15/
Received string:  "Wireless Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15Edit"
Timeout: 5000ms

Call log:
  - Expect "toHaveText" getByRole('region', { name: /product list/i }).getByRole('listitem').first() with timeout 5000ms
  - waiting for getByRole('region', { name: /product list/i }).getByRole('listitem').first()
    14 × locator resolved to <li>…</li>
       - unexpected value "Wireless Gaming MouseCategory: AccessoriesPrice: $29.99Stock: 15Edit"

```

```yaml
- listitem:
  - heading "Wireless Gaming Mouse" [level=3]
  - paragraph: "Category: Accessories"
  - paragraph: "Price: $29.99"
  - paragraph: "Stock: 15"
  - button "Edit"
```

# Test source

```ts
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
  149 |         const theNameField = form.getByLabel('Product Name:');
  150 |         const saveBtn = form.getByRole('button', {name:'Save Changes'});
  151 |         await theNameField.fill("Wireless Gaming Mouse");
  152 |         await saveBtn.click();
  153 |         const theSearchInput = page.getByLabel('Search Products:');
  154 |         await theSearchInput.fill('Wireless Gaming Mouse');
  155 |         const theListContainer = page.getByRole('region', {name: /product list/i});
  156 |         const items = theListContainer.getByRole('listitem');
  157 |         const theItem = items.first();
  158 |         await expect(items).toHaveCount(1);
> 159 |         await expect(theItem).toHaveText(/Wireless Gaming MouseCategory: AccessoriesPrice: \$34.99Stock: 15/);
      |                               ^ Error: expect(locator).toHaveText(expected) failed
  160 |     });
  161 | });
  162 | const searchForItem = (name:string, listItem: Locator) => {
  163 |    return listItem.filter({hasText: name})
  164 | }
```