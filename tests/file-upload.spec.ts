import { test, expect } from '../fixtures/test-fixtures'

test.describe('File Upload', () => {

    test('verify user can upload a text file', async ({ fileUploadPage }) => {

        await fileUploadPage.uploadFile('test-data/sample.txt');

        await expect(fileUploadPage.heading).toHaveText('File Uploaded!');
        await expect(fileUploadPage.uploadedFileName).toHaveText('sample.txt');
    })

    test('verify user can upload a jpeg file', async ({ fileUploadPage }) => {

        await fileUploadPage.uploadFile('test-data/sample.jpg');

        await expect(fileUploadPage.heading).toHaveText('File Uploaded!');
        await expect(fileUploadPage.uploadedFileName).toHaveText('sample.jpg');
    })

    test('verify click without a file gives internal server error page', async ({ fileUploadPage }) => {

        await fileUploadPage.uploadButton.click();
        await expect(fileUploadPage.errorMessage).toBeVisible();

        await fileUploadPage.goBack();
        await expect(fileUploadPage.uploadButton).toBeVisible();
    })

})