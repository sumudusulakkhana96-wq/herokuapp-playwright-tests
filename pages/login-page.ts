import { Locator, Page } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    readonly flashMessage: Locator;
    readonly logOutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByLabel('Username');
        this.password = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });

        this.flashMessage = page.locator('#flash');
        this.logOutButton = page.getByRole('link', { name: 'Logout' });
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(user: string, pass: string) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }



}