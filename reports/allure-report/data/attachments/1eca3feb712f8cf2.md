# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryPageTest/inventorySecanrio.spec.js >> inventory page suppot adding multiple product to the cart
- Location: tests/InventoryPageTest/inventorySecanrio.spec.js:57:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.shopping_cart_badge')
Error: expected value must be a string or regular expression
Expected has type:  number
Expected has value: 3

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
        - button "Cart, 3 items" [ref=e13]:
          - generic [ref=e14]: "3"
      - generic [ref=e15]:
        - generic [ref=e16]: Products
        - generic [ref=e18] [cursor=pointer]:
          - generic [ref=e19]: Name (A to Z)
          - combobox "Sort products" [ref=e20]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e21]:
      - generic [ref=e24]:
        - generic [ref=e25]:
          - button "View details for Sauce Labs Backpack" [ref=e27] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e28]
          - generic [ref=e29]:
            - generic [ref=e30]:
              - button "View details for Sauce Labs Backpack" [ref=e31] [cursor=pointer]:
                - generic [ref=e32]: Sauce Labs Backpack
              - generic [ref=e33]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e34]:
              - generic [ref=e35]: $29.99
              - button "Remove" [ref=e36] [cursor=pointer]
        - generic [ref=e37]:
          - button "View details for Sauce Labs Bike Light" [ref=e39] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e40]
          - generic [ref=e41]:
            - generic [ref=e42]:
              - button "View details for Sauce Labs Bike Light" [ref=e43] [cursor=pointer]:
                - generic [ref=e44]: Sauce Labs Bike Light
              - generic [ref=e45]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e46]:
              - generic [ref=e47]: $9.99
              - button "Remove" [ref=e48] [cursor=pointer]
        - generic [ref=e49]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e51] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e52]
          - generic [ref=e53]:
            - generic [ref=e54]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: Sauce Labs Bolt T-Shirt
              - generic [ref=e57]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e58]:
              - generic [ref=e59]: $15.99
              - button "Remove" [ref=e60] [cursor=pointer]
        - generic [ref=e61]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e63] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e66]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: Sauce Labs Fleece Jacket
              - generic [ref=e69]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e70]:
              - generic [ref=e71]: $49.99
              - button "Add to cart" [ref=e72] [cursor=pointer]
        - generic [ref=e73]:
          - button "View details for Sauce Labs Onesie" [ref=e75] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e76]
          - generic [ref=e77]:
            - generic [ref=e78]:
              - button "View details for Sauce Labs Onesie" [ref=e79] [cursor=pointer]:
                - generic [ref=e80]: Sauce Labs Onesie
              - generic [ref=e81]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e82]:
              - generic [ref=e83]: $7.99
              - button "Add to cart" [ref=e84] [cursor=pointer]
        - generic [ref=e85]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e87] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e88]
          - generic [ref=e89]:
            - generic [ref=e90]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e91] [cursor=pointer]:
                - generic [ref=e92]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e93]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e94]:
              - generic [ref=e95]: $15.99
              - button "Add to cart" [ref=e96] [cursor=pointer]
  - contentinfo [ref=e97]:
    - list [ref=e98]:
      - listitem [ref=e99]:
        - link "X" [ref=e100] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e101]:
        - link "Facebook" [ref=e102] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e103]:
        - link "LinkedIn" [ref=e104] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e105]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test, expect } from "../../fixtures/baseFixture.js";
  2  | import { EXPECTED_PRODUCT_COUNT, TITLES } from "../../utils/constants/constants.js";
  3  | import env from "../../config/env.config.js";
  4  | import { SORT_OPTIONS } from "../../utils/constants.js";
  5  | import { logger } from "../../utils/logging/logger.js";
  6  | import inventoryData from "../../test-data/inventory/products.json" with { type: "json" };
  7  | 
  8  | test('inventory page lists product and sorting', async ({ loginPage, inventoryPage }) => {
  9  | 
  10 |     await loginPage.open();
  11 |     await loginPage.login(env.users.standard, env.password);
  12 |     await expect(inventoryPage.pageTitle).toHaveText(TITLES.PRODUCTS);
  13 |     await expect(inventoryPage.inventoryItems).toHaveCount(EXPECTED_PRODUCT_COUNT);
  14 | });
  15 | 
  16 | test("inventory page sort products by price low to hight", async ({ loggedInPage, inventoryPage }) => {
  17 | 
  18 |     await inventoryPage.sortBy(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
  19 |     const price = await inventoryPage.getAllTexts(inventoryPage.itemPrices);
  20 |     console.log(price);
  21 |     //forEach for map
  22 |     const numericPrice = price.map((p) => Number(p.replace("$", "")));
  23 |     expect(numericPrice).toEqual(numericPrice.slice().sort((a, b) => a - b));
  24 |     logger.info("Verofied inventory product and asscending price sort");
  25 | 
  26 | 
  27 | });
  28 | 
  29 | test("inventory page sort products by price hight to low", async ({ loggedInPage, inventoryPage }) => {
  30 | 
  31 |     await inventoryPage.sortBy(SORT_OPTIONS.PRICE_HIGH_TO_LOW);
  32 |     const price = await inventoryPage.getAllTexts(inventoryPage.itemPrices);
  33 |     console.log(price);
  34 |     //forEach for map
  35 |     const numericPrice = price.map((p) => Number(p.replace("$", "")));
  36 |     expect(numericPrice).toEqual(numericPrice.slice().sort((a, b) => b - a));
  37 |     logger.info("Verofied inventory product and decending price sort");
  38 | 
  39 | });
  40 | /*
  41 | [ '7.99', '9.99', '15.99', '15.99', '29.99', '49.99' ]
  42 | .sort((a,b)=>a-b)
  43 | Negative(-) a come before b
  44 | Posotive(+) b comes before a
  45 | ZERO  () - Both value are equal
  46 | 
  47 | 1st iteration   a.     b.     a-b        dec
  48 | 1               7.99.   9.99.   -2.       7.99 come first
  49 | 2.              9.99.   15.99.   -6       9.99
  50 | 3               15.99','15.99    0      15.99
  51 | 4               15.99', '29.99.  -14
  52 | */
  53 | 
  54 | //A_Z and Z-A
  55 | 
  56 | 
  57 | test.only("inventory page suppot adding multiple product to the cart", async ({ loginPage, inventoryPage }) => {
  58 | 
  59 |     logger.info(`Starting cart scanrio with`);
  60 |     await loginPage.open();
  61 |     await loginPage.login(env.users.standard, env.password);
  62 | 
  63 |     logger.info(`Adding product to cart`)
  64 |     await inventoryPage.addMultipleProducts(['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt']);
  65 | 
> 66 |     await expect(inventoryPage.cartBadge).toHaveText(3);
     |                                           ^ Error: expect(locator).toHaveText(expected) failed
  67 | });
  68 | 
  69 | 
```