import { test, expect } from '@playwright/test';

test.describe('AUTH - Authentication', () => {

    // account admin
    const adminUser = 'betterbytes.academy.admin';
    const adminPass = 'StrongPass@BetterBytesAcademy';

    test.beforeEach(async ({ page }) => {
        await test.step('Truy cập trang đăng nhập WordPress', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/');
        });
    });

    /**
     * CASE 3: @ACC_001 - Create account with editor permission (CSS Version)
     */
    test('@ACC_001: Create account with editor permission', async ({ page }) => {
        const uniqueId = Date.now();
        const newUser = {
            username: `k21_vanh_editor_${uniqueId}`, 
            email: `vanh_ed_${uniqueId}@gmail.com`,
            password: 'StrongPass123@!Vanh',
            role: 'editor'
        };

        await test.step('1. Đăng nhập Admin và chuyển tới trang Add User', async () => {
            await page.locator('#user_login').fill(adminUser);
            await page.locator('#user_pass').fill(adminPass);
            await page.locator('#wp-submit').click(); 
            
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
            await expect(page.locator('.wrap h1')).toContainText('Add User');
        });

        await test.step('2. Nhập thông tin thêm mới User', async () => {
            await page.locator('#user_login').fill(newUser.username);
            await page.locator('#email').fill(newUser.email);
            
            await page.locator('button.wp-generate-pw').click();
            const passInput = page.locator('input[name="pass1"]');
            await passInput.waitFor({ state: 'visible' });
            await passInput.clear();
            await passInput.fill(newUser.password, { force: true });

            await expect(page.locator('#user_login')).toHaveValue(newUser.username);
            await expect(page.locator('#email')).toHaveValue(newUser.email);
            await expect(passInput).toHaveValue(newUser.password);

            await page.locator('#role').selectOption(newUser.role);
        });

        await test.step('3. Click button Add User', async () => {
            const confirmWeakCheckbox = page.locator('input[name="pw_confirm_assertion"]');
            if (await confirmWeakCheckbox.isVisible()) {
                await confirmWeakCheckbox.check();
            }

            const submitBtn = page.getByRole('button', { name: 'Add User', exact: true });
            await submitBtn.click();

            // Kiểm tra thông báo thành công
            await expect(page.locator('#message')).toContainText('New user created');
        });

        await test.step('4. Đăng xuất và đăng nhập lại bằng User Editor', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            const logoutLink = page.locator('a[href*="action=logout"]');
            if (await logoutLink.isVisible()) { await logoutLink.click(); }
            
            await page.locator('#user_login').fill(newUser.username);
            await page.locator('#user_pass').fill(newUser.password);
            await page.locator('#wp-submit').click();
            await expect(page).toHaveURL(/.*wp-admin/);
        });

        await test.step('5. Kiểm tra quyền hạn của Editor', async () => {
            await expect(page.locator('#menu-posts')).toBeVisible();
            await expect(page.locator('#menu-pages')).toBeVisible();
            
            const userMenuText = await page.locator('#menu-users').innerText();
            expect(userMenuText).toContain('Profile');
        });
    });

    /**
     * CASE 4: @ACC_002 - Create account with subscriber permission (CSS Version)
     */
    test('@ACC_002: Create account with subscriber permission', async ({ page }) => {
        const uniqueId = Date.now();
        const newUser = {
            username: `k21_vanh_sub_${uniqueId}`, 
            email: `sub_${uniqueId}@example.com`,
            password: 'Matkhaula321@', 
            role: 'subscriber'
        };

        await test.step('1. Đăng nhập Admin và vào trang tạo User', async () => {
            await page.locator('#user_login').fill(adminUser);
            await page.locator('#user_pass').fill(adminPass);
            await page.locator('#wp-submit').click();
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
        });

        await test.step('2. Nhập thông tin User mới', async () => {
            await page.locator('#user_login').fill(newUser.username);
            await page.locator('#email').fill(newUser.email);
            await page.locator('button.wp-generate-pw').click();
            await page.locator('input[name="pass1"]').fill(newUser.password);
            await page.locator('#role').selectOption(newUser.role);
        });

        await test.step('3. Click button Add User', async () => {
            await page.locator('#createusersubmit').click();
            await expect(page.locator('#message')).toContainText('New user created');
        });

        await test.step('4. Đăng xuất và đăng nhập lại bằng Subscriber', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            const logoutLink = page.locator('a[href*="action=logout"]');
            if (await logoutLink.isVisible()) { await logoutLink.click(); }
            
            await page.locator('#user_login').fill(newUser.username);
            await page.locator('#user_pass').fill(newUser.password);
            await page.locator('#wp-submit').click();
        });

        await test.step('5. Kiểm tra quyền hạn Subscriber', async () => {
            await expect(page.locator('#menu-dashboard')).toBeVisible();
            await expect(page.locator('#menu-posts')).not.toBeVisible();
        });

        await test.step('6. Teardown: Xóa account vừa tạo (CSS Version)', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            await page.locator('a[href*="action=logout"]').click();

            await page.locator('#user_login').fill(adminUser);
            await page.locator('#user_pass').fill(adminPass);
            await page.locator('#wp-submit').click();

            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            await page.locator('#user-search-input').fill(newUser.username);
            await page.locator('#search-submit').click();
            
            const userRow = page.locator(`tr:has-text("${newUser.username}")`);
            await userRow.hover();
            await userRow.locator('.submitdelete').click();

            await page.locator('#delete_option0').check();
            await page.locator('#submit').click();
            await expect(page.locator('#message')).toContainText('User deleted');
        });
    });
})