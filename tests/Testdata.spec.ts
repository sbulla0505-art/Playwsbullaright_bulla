import dotenv from 'dotenv';
import path from 'path';

import test, { expect } from "@playwright/test";

test('Invalid Login', async ({ page }) => {
await page.goto('Process.env.BASE_URL')
 await page.waitForTimeout(3000)
await page.locator('#txtUsername').fill('Process.env.BASE_USERNANE')
await page.locator('#txtPassword').fill('Process.env.BASE_PASS')
await page.locator('#btnLogin').click()
 await page.waitForTimeout(3000)
await expect(page).toHaveURL(/dashboard/)
 await page.waitForTimeout(3000)
});