import { test, expect } from '../fixtures/test-fixtures'

test.describe('Validate dropdown options', () => {

    test('verify the default dropdown state', async ({ dropdownControlPage }) => {

        await expect(dropdownControlPage.dropdown).toHaveValue('');

    })

    test('verify check the dropdown first option slect', async ({ dropdownControlPage }) => {

        await dropdownControlPage.dropdown.selectOption('Option 1');
        await expect(dropdownControlPage.dropdown).toHaveValue('1');

    })

    test('verify check the dropdown second option slect', async ({ dropdownControlPage }) => {

        await dropdownControlPage.dropdown.selectOption('Option 2');
        await expect(dropdownControlPage.dropdown).toHaveValue('2');

    })

    test('verify switching from option 1 to option 2', async ({ dropdownControlPage }) => {

        await dropdownControlPage.dropdown.selectOption('Option 1');
        await expect(dropdownControlPage.dropdown).toHaveValue('1');

        await dropdownControlPage.dropdown.selectOption('Option 2');
        await expect(dropdownControlPage.dropdown).toHaveValue('2');

    })

})