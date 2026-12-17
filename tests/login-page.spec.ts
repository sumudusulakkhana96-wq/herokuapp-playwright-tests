import { test, expect } from '../fixtures/test-fixtures'

const username = process.env.Test_UserName!;
const password = process.env.Test_Password!;
const invalidUserName = process.env.Test_InvalidUserName!;
const invalidPassword = process.env.Test_InvalidPassword!;


test.describe('User Authentication', () => {

    test('verify valid user can log in', async ({ loginPage }) => {

        await loginPage.login(username, password);

        await expect(loginPage.page).toHaveURL('/secure');
        await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
    })

    test('verify login fails with invalid password', async ({ loginPage }) => {

        await loginPage.login(username, invalidPassword);
        await expect(loginPage.page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText('Your password is invalid!');
    });

    test('verify login fail with invalid username', async ({ loginPage }) => {

        await loginPage.login(invalidUserName, password);
        await expect(loginPage.page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
    })

    test('verify login without username and password', async ({ loginPage }) => {

        await loginPage.login('', '');
        await expect(loginPage.page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
    })

    test('verify log out after user logged in', async ({ loginPage }) => {

        await loginPage.login(username, password);
        await expect(loginPage.page).toHaveURL('/secure');

        await loginPage.logOutButton.click();
        await expect(loginPage.page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText('You logged out of the secure area!');
    })

    test('verify Open /Secure directly without authentication', async ({ loginPage }) => {

        await loginPage.page.goto('/secure');
        await expect(loginPage.page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText('You must login to view the secure area!');
    })


})