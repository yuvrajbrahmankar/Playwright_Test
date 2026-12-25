# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryPageTest/inventorySecanrio.spec.js >> inventory page suppot adding multiple product to the cart
- Location: tests/InventoryPageTest/inventorySecanrio.spec.js:57:6

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 3
+ Received  + 2

  Array [
-   Array [
    "Sauce Labs Backpack",
-     "Sauce Labs Bolt",
-   ],
+   "Sauce Labs Bolt T-Shirt",
+   "Sauce Labs Onesie",
  ]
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
      - generic [ref=e15]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
          - generic [ref=e31]:
            - generic [ref=e32]: "1"
            - generic [ref=e33]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e34] [cursor=pointer]:
                - generic [ref=e35]: Sauce Labs Bolt T-Shirt
              - generic [ref=e36]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
              - generic [ref=e37]:
                - generic [ref=e38]: $15.99
                - button "Remove" [ref=e39] [cursor=pointer]
          - generic [ref=e40]:
            - generic [ref=e41]: "1"
            - generic [ref=e42]:
              - button "View details for Sauce Labs Onesie" [ref=e43] [cursor=pointer]:
                - generic [ref=e44]: Sauce Labs Onesie
              - generic [ref=e45]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
              - generic [ref=e46]:
                - generic [ref=e47]: $7.99
                - button "Remove" [ref=e48] [cursor=pointer]
        - generic [ref=e49]:
          - button "Continue Shopping" [ref=e50] [cursor=pointer]
          - button "Checkout" [ref=e51] [cursor=pointer]
  - contentinfo [ref=e52]:
    - list [ref=e53]:
      - listitem [ref=e54]:
        - link "X" [ref=e55] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e56]:
        - link "Facebook" [ref=e57] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e58]:
        - link "LinkedIn" [ref=e59] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e60]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  57 | test.only("inventory page suppot adding multiple product to the cart", async ({ loginPage, inventoryPage, cartPage }) => {
  58 | 
  59 |     logger.info(`Starting cart scanrio with ${inventoryData.cartTestProducts.length}`);
  60 |     await loginPage.open();
  61 |     await loginPage.login(env.users.standard, env.password);
  62 | 
  63 |     logger.info(`Adding product to cart ${inventoryData.cartTestProducts.join(', ')}`)
  64 |     await inventoryPage.addMultipleProducts(inventoryData.cartTestProducts);
  65 | 
  66 |     await expect(inventoryPage.cartBadge).toHaveText(inventoryData.cartTestProducts.length.toString());
  67 | 
  68 |     logger.info("Verified the cart badge count");
  69 | 
  70 |     await inventoryPage.goToCart();
  71 | 
  72 |     const cartProductNames = await cartPage.getCartItemNames();
> 73 |     expect(cartProductNames).toEqual([[
     |                              ^ Error: expect(received).toEqual(expected) // deep equality
  74 |         "Sauce Labs Backpack",
  75 |         "Sauce Labs Bolt",
  76 |     ]]);
  77 |     logger.info(`Verified cart content : ${cartProductNames.join(", ")}`);
  78 | 
  79 | });
  80 | 
  81 | 
```