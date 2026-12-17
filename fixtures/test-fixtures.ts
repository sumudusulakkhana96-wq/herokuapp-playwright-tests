import { test as base } from '@playwright/test';
import { DynamicControls } from '../pages/dynamic-controls-page';

type Fixtures = {
    dynamicControlPage: DynamicControls;
}

export const test = base.extend<Fixtures>({

    dynamicControlPage: async ({ page }, use) => {
        const dynamicControlPage = new DynamicControls(page)
        await dynamicControlPage.goto();
        await use(dynamicControlPage);
    }
})

export { expect } from '@playwright/test'