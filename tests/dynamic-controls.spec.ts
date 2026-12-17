import { test, expect } from '../fixtures/test-fixtures'


test.describe('Dynamic Controls - Add and Remove', () => {

    test('verify the checkbox is visible', async ({ dynamicControlPage }) => {

        await expect(dynamicControlPage.checkbox).toBeVisible();

    })

    test('Verify clicking on remove button, dissaper the checkbox and show the message', async ({ dynamicControlPage }) => {

        await dynamicControlPage.clickRemoveButton();

        await expect(dynamicControlPage.checkbox).toBeHidden();
        await expect(dynamicControlPage.message).toHaveText("It's gone!");
        await expect(dynamicControlPage.addButton).toBeVisible();

    })

    test('Verify clicking on Add button, appear the checkbox and show the message', async ({ dynamicControlPage }) => {

        await test.step('Remove the checkbox', async () => {
            await dynamicControlPage.clickRemoveButton();

            await expect(dynamicControlPage.checkbox).toBeHidden();
        })

        await test.step('Add it back', async () => {
            await dynamicControlPage.clickAddButton();

            await expect(dynamicControlPage.checkbox).toBeVisible();
            await expect(dynamicControlPage.message).toHaveText("It's back!");
        })


    })
})


test.describe('Dynamic Controls - Enable and Disable', () => {
    test('verify default status of textbox', async ({ dynamicControlPage }) => {

        await expect(dynamicControlPage.textbox).toBeDisabled();

    })

    test('verify enable the textbox', async ({ dynamicControlPage }) => {

        await test.step('enable the textbox', async () => {
            await dynamicControlPage.clickEnableButton();
            await expect(dynamicControlPage.textbox).toBeEnabled();
            await expect(dynamicControlPage.message).toHaveText("It's enabled!");
        })

        await test.step('check allow typing', async () => {
            await dynamicControlPage.textbox.fill('Hello');
            await expect(dynamicControlPage.textbox).toHaveValue('Hello');
        })


    })

    test('verify disable the textbox', async ({ dynamicControlPage }) => {

        await test.step('enable the textbox', async () => {
            await dynamicControlPage.clickEnableButton();
            await expect(dynamicControlPage.textbox).toBeEnabled();
            await expect(dynamicControlPage.message).toHaveText("It's enabled!");
        })

        await test.step('disable the textbox', async () => {
            await dynamicControlPage.clickDisableButton();
            await expect(dynamicControlPage.textbox).toBeDisabled();
            await expect(dynamicControlPage.message).toHaveText("It's disabled!");
        })

        await test.step('check not allow typing', async () => {
            await expect(dynamicControlPage.textbox).not.toBeEditable();
            await expect(dynamicControlPage.textbox).toHaveValue('');
        })


    })
})