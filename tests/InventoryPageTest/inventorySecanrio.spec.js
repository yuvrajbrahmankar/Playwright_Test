import { test, expect } from "../../fixtures/baseFixture.js";
import LoginPage from "../../pages/LoginPage.js";
import InventoryPage from "../../pages/InventoryPage.js";
import { EXPECTED_PRODUCT_COUNT, TITLES } from "../../utils/constants/constants.js";
import env from "../../config/env.config.js";
import { SORT_OPTIONS } from "../../utils/constants.js";

test('inventory page lists product and sorting', async ({ loginPage, inventoryPage }) => {

    await loginPage.open();
    await loginPage.login(env.users.standard, env.password);
    await expect(inventoryPage.pageTitle).toHaveText(TITLES.PRODUCTS);
    await expect(inventoryPage.inventoryItems).toHaveCount(EXPECTED_PRODUCT_COUNT);
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
    const price = await inventoryPage.getAllTexts(inventoryPage.itemPrices);
    console.log(price);

});