# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: codegen.spec.js >> test
- Location: tests\codegen.spec.js:4:1

# Error details

```
Error: locator.dblclick: Test ended.
Call log:
  - waiting for getByRole('link', { name: 'Samsung galaxy s6' })

```

# Test source

```ts
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test('test', async ({ page }) => {
  5  |   await page.goto('https://demoblaze.com/');
  6  |   await page.getByRole('link', { name: 'Phones' }).click();
  7  |   await page.getByRole('heading', { name: 'Samsung galaxy s6' }).click();
> 8  |   await page.getByRole('link', { name: 'Samsung galaxy s6' }).dblclick();
     |                                                               ^ Error: locator.dblclick: Test ended.
  9  |   page.once('dialog', dialog => {
  10 |     console.log(`Dialog message: ${dialog.message()}`);
  11 |     dialog.dismiss().catch(() => {});
  12 |   });
  13 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  14 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  15 |   await page.getByRole('button', { name: 'Place Order' }).click();
  16 |   await page.getByRole('textbox', { name: 'Total: 360 Name:' }).dblclick();
  17 |   await page.getByRole('textbox', { name: 'Total: 360 Name:' }).fill('Samsung s6');
  18 |   await page.getByRole('textbox', { name: 'Country:' }).dblclick();
  19 |   await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  20 |   await page.getByRole('textbox', { name: 'City:' }).dblclick();
  21 |   await page.getByRole('textbox', { name: 'City:' }).fill('chennai');
  22 |   await page.getByRole('textbox', { name: 'Credit card:' }).dblclick();
  23 |   await page.getByRole('textbox', { name: 'Credit card:' }).fill('12345678');
  24 |   await page.getByRole('textbox', { name: 'Month:' }).dblclick();
  25 |   await page.getByRole('textbox', { name: 'Month:' }).fill('DEc');
  26 |   await page.getByRole('textbox', { name: 'Month:' }).click();
  27 |   await page.getByRole('textbox', { name: 'Month:' }).fill('december');
  28 |   await page.getByRole('textbox', { name: 'Year:' }).dblclick();
  29 |   await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  30 |   await page.getByRole('textbox', { name: 'Year:' }).press('Enter');
  31 |   await page.getByRole('dialog', { name: 'Place order' }).getByLabel('Close').click();
  32 | });
```