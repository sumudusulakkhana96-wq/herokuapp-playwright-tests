import { test as base } from '@playwright/test';
import { DynamicControls } from '../pages/dynamic-controls-page';
import { CheckboxControls } from '../pages/checkbox-input-page';
import { DropdownControls } from '../pages/select-dropdown-page';
import { LoginPage } from '../pages/login-page';


type Fixtures = {
    dynamicControlPage: DynamicControls;
    checkboxControlPage: CheckboxControls;
    dropdownControlPage: DropdownControls;
    loginPage: LoginPage;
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

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page)
        await loginPage.goto();
        await use(loginPage);
    },
})

export { expect } from '@playwright/test'