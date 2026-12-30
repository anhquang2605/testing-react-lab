# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-dashboard.spec.ts >> Delete products >> Delete Successfull
- Location: e2e\product-dashboard.spec.ts:208:5

# Error details

```
Test timeout of 30000ms exceeded.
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
          - button "Edit" [ref=e24]
          - button "Delete" [active] [ref=e25]
        - listitem [ref=e26]:
          - heading "Mechanical Keyboard" [level=3] [ref=e27]
          - paragraph [ref=e28]: "Category: Accessories"
          - paragraph [ref=e29]: "Price: $79.99"
          - paragraph [ref=e30]: "Stock: 8"
          - button "Edit" [ref=e31]
          - button "Delete" [ref=e32]
        - listitem [ref=e33]:
          - heading "Gaming Headset" [level=3] [ref=e34]
          - paragraph [ref=e35]: "Category: Electronics"
          - paragraph [ref=e36]: "Price: $59.99"
          - paragraph [ref=e37]: "Stock: 12"
          - button "Edit" [ref=e38]
          - button "Delete" [ref=e39]
        - listitem [ref=e40]:
          - heading "USB Microphone" [level=3] [ref=e41]
          - paragraph [ref=e42]: "Category: Electronics"
          - paragraph [ref=e43]: "Price: $49.99"
          - paragraph [ref=e44]: "Stock: 5"
          - button "Edit" [ref=e45]
          - button "Delete" [ref=e46]
    - generic [ref=e47]:
      - paragraph [ref=e48]: would you like to delete product Gaming Mouse?
      - button "Confirm Delete" [ref=e49]
      - button "Cancel Delete" [ref=e50]
    - status
  - button "Open Next.js Dev Tools" [ref=e56] [cursor=pointer]
  - alert [ref=e60]
```