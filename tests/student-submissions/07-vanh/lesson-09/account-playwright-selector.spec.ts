import { test, expect } from '@playwright/test';

test.describe('ACCOUNT - Playwright Selector Version', () => {

    const adminUser = 'betterbytes.academy.admin';
    const adminPass = 'StrongPass@BetterBytesAcademy';

    test.beforeEach(async ({ page }) => {
        await test.step('Truy cập trang đăng nhập WordPress', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/');
        });
    });

    /**
     * CASE 3: @ACC_001 - Create account with editor permission
     */
    test('@ACC_001: Create account with editor permission', async ({ page }) => {
        const uniqueId = Date.now();
        const newUser = {
            username: `k21_vanh_editor_${uniqueId}`, 
            email: `vanh_ed_${uniqueId}@gmail.com`,
            password: 'StrongPass123@!Vanh',
            role: 'Editor' 
        };

        await test.step('1. Đăng nhập Admin và chuyển tới trang Add User', async () => {
            await page.getByLabel(/Username or Email Address/i).fill(adminUser);
            await page.getByLabel(/Password/i).first().fill(adminPass);
            await page.getByRole('button', { name: 'Log In' }).click();
            
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
            await expect(page.getByRole('heading', { name: 'Add User', exact: true })).toBeVisible();
        });

        await test.step('2. Nhập thông tin thêm mới User', async () => {
            await page.getByLabel(/Username/i).first().fill(newUser.username);
            await page.getByLabel(/Email/i).first().fill(newUser.email);
            
            await page.getByRole('button', { name: /Show password/i }).or(page.getByRole('button', { name: /Generate password/i })).click();
            
            const passInput = page.locator('input[name="pass1"]');
            await passInput.fill(newUser.password);

            await expect(page.getByLabel(/Username/i).first()).toHaveValue(newUser.username);
            await expect(page.getByLabel(/Email/i).first()).toHaveValue(newUser.email);
            await expect(passInput).toHaveValue(newUser.password);

            await page.getByLabel(/Role/i).selectOption({ label: newUser.role });
        });

        await test.step('3. Click button Add User', async () => {
            await page.getByRole('button', { name: 'Add User', exact: true }).click();
            await expect(page.getByText('New user created.')).toBeVisible();
        });

        await test.step('4. Đăng xuất và đăng nhập lại bằng User mới', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            await page.getByRole('link', { name: /log out/i }).click();
            
            await page.getByLabel(/Username or Email Address/i).fill(newUser.username);
            await page.getByLabel(/Password/i).first().fill(newUser.password); 
            
            await page.getByRole('button', { name: 'Log In' }).click();
            
            await expect(page).toHaveURL(/.*wp-admin/, { timeout: 10000 });
        });

        await test.step('5. Kiểm tra quyền hạn của Editor', async () => {
            await expect(page.getByRole('link', { name: 'Posts', exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Pages', exact: true })).toBeVisible();
            
            // Menu Users chỉ chứa Profile
            const userMenu = page.locator('#menu-users');
            await expect(userMenu).toContainText('Profile');
            await expect(userMenu).not.toContainText('All Users');
        });
    });

    /**
     * CASE 4: @ACC_002 - Create account with subscriber permission
     */
    test('@ACC_002: Create account with subscriber permission', async ({ page }) => {
        const uniqueId = Date.now();
        const newUser = {
            username: `k21_vanh_sub_${uniqueId}`, 
            email: `sub_${uniqueId}@example.com`,
            password: 'Matkhaula321@', 
            role: 'Subscriber'
        };

        await test.step('1. Đăng nhập Admin và chuyển tới trang Add User', async () => {
            await page.getByLabel(/Username or Email Address/i).fill(adminUser);
            await page.getByLabel(/Password/i).first().fill(adminPass);
            await page.getByRole('button', { name: 'Log In' }).click();
            
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php', { waitUntil: 'domcontentloaded' });
        });

        await test.step('2. Nhập thông tin User mới', async () => {
            await page.getByLabel(/Username/i).first().fill(newUser.username);
            await page.getByLabel(/Email/i).first().fill(newUser.email);
            
            const genBtn = page.getByRole('button', { name: /Generate password/i }).or(page.getByRole('button', { name: /Show password/i }));
            await genBtn.click();
            
            const passInput = page.locator('input[name="pass1"]');
            await passInput.fill(newUser.password);

            await expect(page.getByLabel(/Username/i).first()).toHaveValue(newUser.username);
            await page.getByLabel(/Role/i).selectOption({ label: newUser.role });
        });

        await test.step('3. Click button Add User', async () => {
            await page.getByRole('button', { name: 'Add User', exact: true }).click();
            await expect(page.getByText('New user created.')).toBeVisible();
        });

        await test.step('4. Đăng xuất và đăng nhập lại bằng User Subscriber', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            await page.getByRole('link', { name: /log out/i }).click();
            
            await page.getByLabel(/Username or Email Address/i).fill(newUser.username);
            await page.getByLabel(/Password/i).first().fill(newUser.password);
            await page.getByRole('button', { name: 'Log In' }).click();
            
            await expect(page).toHaveURL(/.*wp-admin/, { timeout: 10000 });
        });

        await test.step('5. Kiểm tra quyền hạn của Subscriber', async () => {
            await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
            // Subscriber không được thấy menu Posts
            await expect(page.getByRole('link', { name: 'Posts', exact: true })).not.toBeVisible();
            
            const userMenu = page.locator('#menu-users');
            await expect(userMenu).toContainText('Profile');
        });

        await test.step('6. Teardown: Xóa account vừa tạo', async () => {
            // Quay lại quyền Admin
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            await page.getByRole('link', { name: /log out/i }).click();

            await page.getByLabel(/Username or Email Address/i).fill(adminUser);
            await page.getByLabel(/Password/i).first().fill(adminPass);
            await page.getByRole('button', { name: 'Log In' }).click();

            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            
            // Tìm và xóa User bằng Playwright Selector (Row & Link)
            await page.getByLabel(/Search Users/i).fill(newUser.username);
            await page.getByRole('button', { name: /Search Users/i }).first().click();
            
            const userRow = page.getByRole('row', { name: newUser.username });
            await userRow.hover();
            // ko biết sao cứ lỗi ở đoạn này 
            await page.getByRole('link', { name: `Delete “${newUser.username}”` }).click();
            
            await page.getByRole('button', { name: 'Confirm Deletion' }).click();
            await expect(page.getByText('User deleted.')).toBeVisible();
        });
    });
});