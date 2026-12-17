import type { Locator, Page } from '@playwright/test';

export class DynamicControls {

    readonly page: Page;
    readonly removeButton: Locator;
    readonly addButton: Locator;
    readonly message: Locator;
    readonly checkbox: Locator;

    readonly textbox: Locator;
    readonly enableButton: Locator;
    readonly disableButton: Locator;

    constructor(page: Page) {

        this.page = page;
        this.removeButton = page.getByRole('button', { name: 'Remove' });
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.message = page.locator('#message');
        this.checkbox = page.getByRole('checkbox');

        this.textbox = page.getByRole('textbox');
        this.enableButton = page.getByRole('button', { name: 'Enable' });
        this.disableButton = page.getByRole('button', { name: 'Disable' });

    }

    async goto() {
        await this.page.goto('/dynamic_controls');
    }

    async clickRemoveButton() {
        await this.removeButton.click();
    }

    async clickAddButton() {
        await this.addButton.click();
    }

    async clickEnableButton() {
        await this.enableButton.click();
    }

    async clickDisableButton() {
        await this.disableButton.click();
    }

}