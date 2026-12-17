import { test, expect } from '../fixtures/test-fixtures'

test.describe('Checkboxes check and uncheck', () => {

    test('verify the default checkbox state', async ({ checkboxControlPage }) => {

        await expect(checkboxControlPage.firstCheckbox).not.toBeChecked();
        await expect(checkboxControlPage.secondCheckbox).toBeChecked();

    })

    test('verify user can check the first checkbox', async ({ checkboxControlPage }) => {
        await checkboxControlPage.firstCheckbox.check();
        await expect(checkboxControlPage.firstCheckbox).toBeChecked();
    });

    test('verify user can check the second checkbox', async ({ checkboxControlPage }) => {
        await checkboxControlPage.secondCheckbox.uncheck();
        await expect(checkboxControlPage.secondCheckbox).not.toBeChecked();

        await checkboxControlPage.secondCheckbox.check();
        await expect(checkboxControlPage.secondCheckbox).toBeChecked();
    });

    test('verify user can check both checkboxes', async ({ checkboxControlPage }) => {

        await checkboxControlPage.secondCheckbox.uncheck();
        await checkboxControlPage.firstCheckbox.check();
        await checkboxControlPage.secondCheckbox.check();

        await expect(checkboxControlPage.firstCheckbox).toBeChecked();
        await expect(checkboxControlPage.secondCheckbox).toBeChecked();
    });

    test('verify user can see both checkboxes unchecked', async ({ checkboxControlPage }) => {
        await checkboxControlPage.secondCheckbox.uncheck();

        await expect(checkboxControlPage.firstCheckbox).not.toBeChecked();
        await expect(checkboxControlPage.secondCheckbox).not.toBeChecked();

    })
})