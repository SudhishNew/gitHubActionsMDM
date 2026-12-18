
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('heading', { name: 'Samsung galaxy s6' }).click();
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).dblclick();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.getByRole('textbox', { name: 'Total: 360 Name:' }).dblclick();
  await page.getByRole('textbox', { name: 'Total: 360 Name:' }).fill('Samsung s6');
  await page.getByRole('textbox', { name: 'Country:' }).dblclick();
  await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  await page.getByRole('textbox', { name: 'City:' }).dblclick();
  await page.getByRole('textbox', { name: 'City:' }).fill('chennai');
  await page.getByRole('textbox', { name: 'Credit card:' }).dblclick();
  await page.getByRole('textbox', { name: 'Credit card:' }).fill('12345678');
  await page.getByRole('textbox', { name: 'Month:' }).dblclick();
  await page.getByRole('textbox', { name: 'Month:' }).fill('DEc');
  await page.getByRole('textbox', { name: 'Month:' }).click();
  await page.getByRole('textbox', { name: 'Month:' }).fill('december');
  await page.getByRole('textbox', { name: 'Year:' }).dblclick();
  await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  await page.getByRole('textbox', { name: 'Year:' }).press('Enter');
  await page.getByRole('dialog', { name: 'Place order' }).getByLabel('Close').click();
});