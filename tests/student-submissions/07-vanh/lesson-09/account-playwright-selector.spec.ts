import { test, expect } from '@playwright/test';

test.describe('AUTH - Authentication (Playwright Selector version)', () => {

    // account admin
    const adminUser = 'betterbytes.academy.admin';
    const adminPass = 'StrongPass@BetterBytesAcademy';

    test.beforeEach(async ({ page }) => {
        await test.step('Truy cập trang đăng nhập WordPress', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/');
        });
    });

    /**
     * CASE 1: @AUTH_001 - Login fail
     */
    test('@AUTH_001: Login fail', async ({ page }) => {
        const invalidUser = 'kjdlkgj';
        const invalidPass = '1234567890';

        await test.step('1. Nhập vào thông tin username, password bị sai', async () => {
            await page.getByLabel('Username or Email Address').fill(invalidUser); 
            await page.getByLabel('Password', { exact: true }).fill(invalidPass);

            await expect(page.getByLabel('Username or Email Address')).toHaveValue(invalidUser);
            await expect(page.getByLabel('Password', { exact: true })).toHaveValue(invalidPass);
        });

        await test.step('2. Click button login', async () => {
            await page.getByRole('button', {name: 'Log In'}).click();

            const error = page.getByText(`Error: The username ${invalidUser} is not registered on this site.`);
            await expect(error).toBeVisible();
        });
    });

    /**
     * CASE 2: @AUTH_002 - Login success
     */
    test('@AUTH_002: Login success', async ({ page }) => {

        await test.step('1. Input data đúng', async () => {
            await page.getByLabel('Username or Email Address').fill(adminUser);
            await page.getByLabel('Password', { exact: true }).fill(adminPass);

            await expect(page.getByLabel('Username or Email Address')).toHaveValue(adminUser);
            await expect(page.getByLabel('Password', { exact: true })).toHaveValue(adminPass);
        });

        await test.step('2. Click button login', async () => {
            await page.getByRole('button', {name: 'Log In'}).click();
            
            await expect(page).toHaveURL(/.*wp-admin/);
            await expect(page.getByRole('heading', {name: 'Dashboard'})).toBeVisible();
        });
    });
});