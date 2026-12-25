// tests/login/positiveLogin.spec.js  (data-driven idea)
import { test, expect } from "../fixtures/baseFixture.js";
import { readJSON } from "../utils/dataReader.js";
import env from "../config/env.config.js";

const users = readJSON("users.json");

// One test PER valid user — generated from data
for (const [key, user] of Object.entries(users)) {
    if (!user.canLogin) {
        continue;
    }
    test(`valid user "${key}" can log in`, async ({
        loginPage,
        inventoryPage,
    }) => {
        await loginPage.open();
        await loginPage.login(user.username, env.password);
        expect(await inventoryPage.isLoaded()).toBeTruthy();
    });
}