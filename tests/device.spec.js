import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 17'],
});

test('test', async ({ page }) => {
});