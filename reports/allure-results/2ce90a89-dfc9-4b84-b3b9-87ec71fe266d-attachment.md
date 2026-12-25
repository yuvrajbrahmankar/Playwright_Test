# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryPageTest/inventorySecanrio.spec.js >> inventory page sorts products by price high to low
- Location: tests/InventoryPageTest/inventorySecanrio.spec.js:28:1

# Error details

```
TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('[data-test="product-sort-container"]')

```

# Test source

```ts
  155 |         return this._resolve(locator).isChecked();
  156 |     }
  157 | 
  158 |     /* ===== FILE UPLOAD ===== */
  159 | 
  160 |     /**
  161 |      * Upload one or more files to a file input.
  162 |      * @param {string|import('@playwright/test').Locator} locator
  163 |      * @param {string|string[]} filePaths
  164 |      */
  165 |     async uploadFile(locator, filePaths) {
  166 |         await this._resolve(locator).setInputFiles(filePaths);
  167 |         const count = Array.isArray(filePaths) ? filePaths.length : 1;
  168 |         logger.info(`Uploaded ${count} file(s) to: ${this._describe(locator)}`);
  169 |     }
  170 | 
  171 |     /**
  172 |      * Type text into an input field.
  173 |      * @param {string|import('@playwright/test').Locator} locator
  174 |      * @param {string} text
  175 |      */
  176 |     async fill(locator, text) {
  177 |         const element = this._resolve(locator);
  178 |         await element.waitFor({ state: "visible" });
  179 |         await element.fill(text);
  180 |         logger.info(`Filled field: ${this._describe(locator)}`);
  181 |     }
  182 | 
  183 |     /**
  184 |      * Get trimmed inner text of an element.
  185 |      * @param {string|import('@playwright/test').Locator} locator
  186 |      * @returns {Promise<string>}
  187 |      */
  188 |     async getText(locator) {
  189 |         const element = this._resolve(locator);
  190 |         await element.waitFor({ state: "visible" });
  191 |         const text = (await element.innerText()).trim();
  192 |         logger.debug(`Read text from ${this._describe(locator)}: ${text}`);
  193 |         return text;
  194 |     }
  195 | 
  196 |     /**
  197 |      * Get inner text for every element matching the locator.
  198 |      * @param {string|import('@playwright/test').Locator} locator
  199 |      * @returns {Promise<string[]>}
  200 |      */
  201 |     async getAllTexts(locator) {
  202 |         const element = this._resolve(locator);
  203 |         return (await element.allInnerTexts()).map((t) => t.trim());
  204 |     }
  205 | 
  206 |     /** Get the value of an input/textarea/select. */
  207 |     async getValue(locator) {
  208 |         return this._resolve(locator).inputValue();
  209 |     }
  210 | 
  211 |     /** Get an attribute value of an element. */
  212 |     async getAttribute(locator, attribute) {
  213 |         return this._resolve(locator).getAttribute(attribute);
  214 |     }
  215 | 
  216 |     /* ===== STATE CHECKS ===== */
  217 | 
  218 |     /**
  219 |      * Check if an element is visible (no throw).
  220 |      * @param {string|import('@playwright/test').Locator} locator
  221 |      * @returns {Promise<boolean>}
  222 |      */
  223 |     async isVisible(locator) {
  224 |         const element = this._resolve(locator);
  225 |         return element.isVisible();
  226 |     }
  227 | 
  228 |     /** Whether an element is enabled. */
  229 |     async isEnabled(locator) {
  230 |         return this._resolve(locator).isEnabled();
  231 |     }
  232 | 
  233 |     /** Whether an element is disabled. */
  234 |     async isDisabled(locator) {
  235 |         return this._resolve(locator).isDisabled();
  236 |     }
  237 | 
  238 |     /**
  239 |      * Count elements matching a locator.
  240 |      * @param {string|import('@playwright/test').Locator} locator
  241 |      * @returns {Promise<number>}
  242 |      */
  243 |     async count(locator) {
  244 |         return this._resolve(locator).count();
  245 |     }
  246 | 
  247 |     /* ===== DROPDOWNS (native <select>) ===== */
  248 | 
  249 |     /**
  250 |      * Select an option from a native dropdown by value.
  251 |      * @param {string|import('@playwright/test').Locator} locator
  252 |      * @param {string} value
  253 |      */
  254 |     async selectByValue(locator, value) {
> 255 |         await this._resolve(locator).selectOption(value);
      |                                      ^ TimeoutError: locator.selectOption: Timeout 15000ms exceeded.
  256 |         logger.info(`Selected option "${value}" in: ${this._describe(locator)}`);
  257 |     }
  258 | 
  259 |     /** Select a dropdown option by its visible label. */
  260 |     async selectByLabel(locator, label) {
  261 |         await this._resolve(locator).selectOption({ label });
  262 |         logger.info(`Selected option "${label}" in: ${this._describe(locator)}`);
  263 |     }
  264 | 
  265 |     /** Select a dropdown option by index. */
  266 |     async selectByIndex(locator, index) {
  267 |         await this._resolve(locator).selectOption({ index });
  268 |         logger.info(
  269 |             `Selected option at index ${index} in: ${this._describe(locator)}`,
  270 |         );
  271 |     }
  272 | 
  273 |     /* ===== WAITS ===== */
  274 | 
  275 |     /**
  276 |      * Wait for an element to reach a given state.
  277 |      * @param {string|import('@playwright/test').Locator} locator
  278 |      * @param {'attached'|'detached'|'visible'|'hidden'} state
  279 |      */
  280 |     async waitFor(locator, state = "visible", timeout) {
  281 |         await this._resolve(locator).waitFor({ state, timeout });
  282 |     }
  283 | 
  284 |     /**
  285 |      * Wait for the page to reach a load state.
  286 |      * @param {'load'|'domcontentloaded'|'networkidle'} [state='load']
  287 |      */
  288 |     async waitForLoadState(state = "load") {
  289 |         await this.page.waitForLoadState(state);
  290 |     }
  291 | 
  292 |     /** Wait for the URL to match a string or regex. */
  293 |     async waitForUrl(url, timeout) {
  294 |         await this.page.waitForURL(url, { timeout });
  295 |     }
  296 | 
  297 |     /* ===== ALERTS / DIALOGS ===== */
  298 | 
  299 |     /**
  300 |      * Accept the next JS dialog (alert/confirm/prompt).
  301 |      * @param {string} [promptText] optional text for prompt dialogs
  302 |      */
  303 |     async acceptDialog(promptText) {
  304 |         this.page.once("dialog", async (dialog) => {
  305 |             await dialog.accept(promptText);
  306 |         });
  307 |     }
  308 | 
  309 |     /** Dismiss the next JS dialog. */
  310 |     async dismissDialog() {
  311 |         this.page.once("dialog", async (dialog) => {
  312 |             await dialog.dismiss();
  313 |         });
  314 |     }
  315 | 
  316 |     /* ===== FRAMES / TABS ===== */
  317 | 
  318 |     /**
  319 |      * Get a FrameLocator for interacting inside an iframe.
  320 |      * @param {string} frameSelector
  321 |      */
  322 |     frame(frameSelector) {
  323 |         return this.page.frameLocator(frameSelector);
  324 |     }
  325 | 
  326 |     /**
  327 |      * Wait for and return a newly opened tab/popup triggered by an action.
  328 |      * @param {() => Promise<void>} action the action that opens the new tab
  329 |      * @returns {Promise<import('@playwright/test').Page>}
  330 |      */
  331 |     async openNewTab(action) {
  332 |         const [newPage] = await Promise.all([
  333 |             this.page.context().waitForEvent("page"),
  334 |             action(),
  335 |         ]);
  336 |         await newPage.waitForLoadState();
  337 |         return newPage;
  338 |     }
  339 | 
  340 |     /* ===== SCROLL / JS ===== */
  341 | 
  342 |     /** Scroll an element into view. */
  343 |     async scrollIntoView(locator) {
  344 |         await this._resolve(locator).scrollIntoViewIfNeeded();
  345 |     }
  346 | 
  347 |     /** Click via JavaScript (useful for stubborn elements). */
  348 |     async jsClick(locator) {
  349 |         await this._resolve(locator).evaluate((el) => el.click());
  350 |     }
  351 | 
  352 |     /**
  353 |      * Return the current page title.
  354 |      * @returns {Promise<string>}
  355 |      */
```