import { test as base } from '@playwright/test';
import { DynamicControls } from '../pages/dynamic-controls-page';
import { CheckboxControls } from '../pages/checkbox-input-page';

type Fixtures = {
    dynamicControlPage: DynamicControls;
    checkboxControlPage: CheckboxControls;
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
    }
})

export { expect } from '@playwright/test'