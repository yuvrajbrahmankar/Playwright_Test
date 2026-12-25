# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryPageTest/inventorySecanrio.spec.js >> inventory page sorts products by name A to Z
- Location: tests/InventoryPageTest/inventorySecanrio.spec.js:17:1

# Error details

```
ReferenceError: logger is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, empty" [ref=e13]
      - generic [ref=e14]:
        - generic [ref=e15]: Products
        - generic [ref=e17] [cursor=pointer]:
          - generic [ref=e18]: Name (A to Z)
          - combobox "Sort products" [ref=e19]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e20]:
      - generic [ref=e23]:
        - generic [ref=e24]:
          - button "View details for Sauce Labs Backpack" [ref=e26] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e27]
          - generic [ref=e28]:
            - generic [ref=e29]:
              - button "View details for Sauce Labs Backpack" [ref=e30] [cursor=pointer]:
                - generic [ref=e31]: Sauce Labs Backpack
              - generic [ref=e32]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e33]:
              - generic [ref=e34]: $29.99
              - button "Add to cart" [ref=e35] [cursor=pointer]
        - generic [ref=e36]:
          - button "View details for Sauce Labs Bike Light" [ref=e38] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e39]
          - generic [ref=e40]:
            - generic [ref=e41]:
              - button "View details for Sauce Labs Bike Light" [ref=e42] [cursor=pointer]:
                - generic [ref=e43]: Sauce Labs Bike Light
              - generic [ref=e44]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e45]:
              - generic [ref=e46]: $9.99
              - button "Add to cart" [ref=e47] [cursor=pointer]
        - generic [ref=e48]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e50] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e53]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e54] [cursor=pointer]:
                - generic [ref=e55]: Sauce Labs Bolt T-Shirt
              - generic [ref=e56]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e57]:
              - generic [ref=e58]: $15.99
              - button "Add to cart" [ref=e59] [cursor=pointer]
        - generic [ref=e60]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e62] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e63]
          - generic [ref=e64]:
            - generic [ref=e65]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e66] [cursor=pointer]:
                - generic [ref=e67]: Sauce Labs Fleece Jacket
              - generic [ref=e68]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e69]:
              - generic [ref=e70]: $49.99
              - button "Add to cart" [ref=e71] [cursor=pointer]
        - generic [ref=e72]:
          - button "View details for Sauce Labs Onesie" [ref=e74] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e75]
          - generic [ref=e76]:
            - generic [ref=e77]:
              - button "View details for Sauce Labs Onesie" [ref=e78] [cursor=pointer]:
                - generic [ref=e79]: Sauce Labs Onesie
              - generic [ref=e80]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e81]:
              - generic [ref=e82]: $7.99
              - button "Add to cart" [ref=e83] [cursor=pointer]
        - generic [ref=e84]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e86] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e87]
          - generic [ref=e88]:
            - generic [ref=e89]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e90] [cursor=pointer]:
                - generic [ref=e91]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e92]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e93]:
              - generic [ref=e94]: $15.99
              - button "Add to cart" [ref=e95] [cursor=pointer]
  - contentinfo [ref=e96]:
    - list [ref=e97]:
      - listitem [ref=e98]:
        - link "X" [ref=e99] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e100]:
        - link "Facebook" [ref=e101] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e102]:
        - link "LinkedIn" [ref=e103] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e104]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test, expect } from "../../fixtures/baseFixture.js";
  2  | import LoginPage from "../../pages/LoginPage.js";
  3  | import InventoryPage from "../../pages/InventoryPage.js";
  4  | import { EXPECTED_PRODUCT_COUNT, TITLES } from "../../utils/constants/constants.js";
  5  | import env from "../../config/env.config.js";
  6  | import { SORT_OPTIONS } from "../../utils/constants.js";
  7  | 
  8  | test('inventory page lists product and sorting', async ({ loginPage, inventoryPage }) => {
  9  | 
  10 |     await loginPage.open();
  11 |     await loginPage.login(env.users.standard, env.password);
  12 |     await expect(inventoryPage.pageTitle).toHaveText(TITLES.PRODUCTS);
  13 |     await expect(inventoryPage.inventoryItems).toHaveCount(EXPECTED_PRODUCT_COUNT);
  14 | });
  15 | 
  16 | // create separate test case for sorting by name A to Z
  17 | test('inventory page sorts products by name A to Z', async ({ loggedInPage, inventoryPage }) => {
  18 |     await inventoryPage.sortBy(SORT_OPTIONS.NAME_A_TO_Z);
  19 |     const names = await inventoryPage.getAllTexts(inventoryPage.itemNames);
  20 |     console.log(names);
  21 |     expect(names).toEqual(
  22 |         names.slice().sort((a, b) => a.localeCompare(b))
  23 |     );
> 24 |     logger.info("Verified inventory products and ascending name sort");
     |     ^ ReferenceError: logger is not defined
  25 | });
  26 | 
  27 | // create separate test case for sorting by price high to low
  28 | test('inventory page sorts products by price high to low', async ({ inventoryPage }) => {
  29 |     await inventoryPage.sortBy(SORT_OPTIONS.PRICE_HIGH_TO_LOW);
  30 |     const price = await inventoryPage.getAllTexts(inventoryPage.itemPrices);
  31 |     console.log(price);
  32 |     const numericPrices = price.map((p) => Number(p.replace("$", "")));
  33 |     expect(numericPrices).toEqual(
  34 |         numericPrices.slice().sort((a, b) => b - a)
  35 |     );
  36 |     logger.info("Verified inventory products and descending price sort");
  37 | });
  38 | 
  39 | // create separate test case for sorting alphabetically by name Z to A
  40 | test('inventory page sorts products by name Z to A', async ({ inventoryPage }) => {
  41 |     await inventoryPage.sortBy(SORT_OPTIONS.NAME_Z_TO_A);
  42 |     const names = await inventoryPage.getAllTexts(inventoryPage.itemNames);
  43 |     console.log(names);
  44 |     expect(names).toEqual(
  45 |         names.slice().sort((a, b) => b.localeCompare(a))
  46 |     );
  47 |     logger.info("Verified inventory products and descending name sort");
  48 | });
  49 | 
  50 | 
  51 | 
```