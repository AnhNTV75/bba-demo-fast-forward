import { Page, Locator } from '@playwright/test';

export class TodoPage {
    readonly page: Page;
    readonly taskInput: Locator;
    readonly addTaskButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.taskInput = page.getByPlaceholder('Enter a new task');
        this.addTaskButton = page.getByRole('button', { name: 'Add Task' });
    }

    async goto() {
        await this.page.goto('https://material.playwrightvn.com/03-xpath-todo-list.html');
    }

    async addTask(taskName: string) {
        await this.taskInput.fill(taskName);
        await this.addTaskButton.click();
    }
}