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

Locator:  locator('.shopping_cart_badge')
Expected: "4"
Received: "3"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('.shopping_cart_badge') with timeout 5000ms
  - waiting for locator('.shopping_cart_badge')
    14 × locator resolved to <span class="shopping_cart_badge" data-test="shopping-cart-badge">3</span>
       - unexpected value "3"

```

```yaml
- text: "3"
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
> 66 |     await expect(inventoryPage.cartBadge).toHaveText("4");
     |                                           ^ Error: expect(locator).toHaveText(expected) failed
  67 | });
  68 | 
  69 | 
```