import { test as base } from '@playwright/test';
import { DynamicControls } from '../pages/dynamic-controls-page';
import { CheckboxControls } from '../pages/checkbox-input-page';
import { DropdownControls } from '../pages/select-dropdown-page';

type Fixtures = {
    dynamicControlPage: DynamicControls;
    checkboxControlPage: CheckboxControls;
    dropdownControlPage: DropdownControls
}

export const test = base.extend<Fixtures>({

    dynamicControlPage: async ({ page }, use) => {
        const dynamicControlPage = new DynamicControls(page)
        await dynamicControlPage.goto();
        await use(dynamicControlPage);
    },
    checkboxControlPage: async ({ page }, use) => {
        const checkboxControlPage = new CheckboxControls(page)
        await checkboxControlPage.goto();
        await use(checkboxControlPage);
    },
    dropdownControlPage: async ({ page }, use) => {
        const dropdownControlPage = new DropdownControls(page)
        await dropdownControlPage.goto();
        await use(dropdownControlPage);
    },
})

export { expect } from '@playwright/test'