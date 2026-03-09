import { test, expect } from '@playwright/test';

test.describe('AUTH - Authentication (CSS Selector version)', () => {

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
            await page.locator('#user_login').fill(invalidUser); 
            await page.locator('#user_pass').fill(invalidPass);

            await expect(page.locator('#user_login')).toHaveValue(invalidUser);
            await expect(page.locator('#user_pass')).toHaveValue(invalidPass);
        });

        await test.step('2. Click button login', async () => {
            await page.click('#wp-submit');

            const error = page.locator('#login_error');
            await expect(error).toContainText(`Error: The username ${invalidUser} is not registered on this site.`);
        });
    });

    /**
     * CASE 2: @AUTH_002 - Login success
     */
    test('@AUTH_002: Login success', async ({ page }) => {

        await test.step('1. Input data đúng', async () => {
            await page.locator('#user_login').fill(adminUser);
            await page.locator('#user_pass').fill(adminPass);

            await expect(page.locator('#user_login')).toHaveValue(adminUser);
            await expect(page.locator('#user_pass')).toHaveValue(adminPass);
        });

        await test.step('2. Click button login', async () => {
            await page.click('#wp-submit');
            
            await expect(page).toHaveURL(/.*wp-admin/);
            await expect(page.locator('h1')).toContainText('Dashboard');
        });
    });
});