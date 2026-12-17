import type { Locator, Page } from '@playwright/test';

export class DropdownControls {
    readonly page: Page;
    readonly dropdown: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dropdown = page.getByRole("combobox");
    }

    async goto() {
        await this.page.goto('/dropdown');
    }

    async selectOption(dropdownItem: string) {
        await this.dropdown.selectOption(dropdownItem)
    }
}