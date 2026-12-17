import type { Locator, Page } from '@playwright/test';

export class FileUploadPage {

    readonly page: Page;
    readonly fileInput: Locator;
    readonly uploadButton: Locator;
    readonly uploadedFileName: Locator;
    readonly heading: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {

        this.page = page;
        this.fileInput = page.locator('#file-upload');
        this.uploadButton = page.getByRole('button', { name: 'Upload' });
        this.uploadedFileName = page.locator('#uploaded-files');
        this.heading = page.getByRole('heading', { name: 'File Uploaded!' });
        this.errorMessage = page.getByText('Internal Server Error');

    }

    async goto() {
        await this.page.goto('/upload');
    }

    async uploadFile(filePath: string) {
        await this.fileInput.setInputFiles(filePath);
        await this.uploadButton.click();

    }

    async goBack() {
        await this.page.goBack();
    }


}

