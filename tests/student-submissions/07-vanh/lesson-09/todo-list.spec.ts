import { test, expect } from '@playwright/test';
import { TodoPage } from './demo'; 

test('Kiểm tra thêm task mới vào To-Do List', async ({ page }) => {
    const todoPage = new TodoPage(page);
    
    await todoPage.goto();
    
    await todoPage.addTask('Học Playwright Lesson 09');
    
    const newTask = page.locator('ul#task-list li').last();
    await expect(newTask).toContainText('Học Playwright Lesson 09');
});
