import type { Locator, Page } from '@playwright/test';

export class CheckboxControls {

    readonly page: Page;
    readonly firstCheckbox: Locator;
    readonly secondCheckbox: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstCheckbox = page.getByRole('checkbox').nth(0);
        this.secondCheckbox = page.getByRole('checkbox').nth(1);
    }

    async goto() {
        await this.page.goto('/checkboxes');
    }

    async checkedFirstCheckbox() {
        await this.firstCheckbox.check();
    }

    async unCheckedFirstCheckbox() {
        await this.firstCheckbox.uncheck();
    }

    async checkedSecondCheckbox() {
        await this.secondCheckbox.check();
    }

    async unCheckedSecondCheckbox() {
        await this.secondCheckbox.uncheck();
    }
}