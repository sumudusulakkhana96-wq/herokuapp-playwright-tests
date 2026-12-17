import { test as base } from '@playwright/test';
import { DynamicControls } from '../pages/dynamic-controls-page';
import { CheckboxControls } from '../pages/checkbox-input-page';
import { DropdownControls } from '../pages/select-dropdown-page';
import { LoginPage } from '../pages/login-page';
import { FileUploadPage } from '../pages/file-upload-page';


type Fixtures = {
    dynamicControlPage: DynamicControls;
    checkboxControlPage: CheckboxControls;
    dropdownControlPage: DropdownControls;
    loginPage: LoginPage;
    fileUploadPage: FileUploadPage;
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

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page)
        await loginPage.goto();
        await use(loginPage);
    },

    fileUploadPage: async ({ page }, use) => {
        const fileUploadPage = new FileUploadPage(page)
        await fileUploadPage.goto();
        await use(fileUploadPage);
    },
})

export { expect } from '@playwright/test'