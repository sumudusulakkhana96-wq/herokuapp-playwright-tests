Heroku-Playwright-tests

UI tetst for a few pages of the internet, It was writen with Playwright and Typescript.

I have built this as a requirement of Technical Interview done By Gapstars. 
automated common web elements : Login Authentication, Dynamic Controls, File Upload, checkboxes and dropdown elements.

Page Covered

01). Login Form Authentication - Valid Login, Wrong Username, Wrong Password, empty fields. Logout, Opening/Secure without logging in. 

02). Checkboxes - Defualt Status, Checking checkboxes, Uncheking checkboxes. 

03). Drowdown - Default Option, Selecting Option 1, Selecting Option 2, Switching between option 1 to Option 2.

04). Dynamic Authentication - Remove/Add the checkbox and Enable/Disable the test box, waitikng for the loaded without hard waits.

05). File Upload - Uploading a text file and an image, and clicking Upload with no file Selected. 

Project Stacture

- fixtures/ : Custom fixtures that create each page object and open the page
- pages/ : Page Objects (locators and action only, no assertions)
- tests/ : the tests files (*.spec.ts)
- test-data/ : Files used by the upload tests

How It was built

01). Page Object model : each page has it's own class. Tests don't use Locators directly and so if a locator changes i only fix it over one place.

02). Fixtures : instead of beforeEach in everyfile, a test asks for the page it needs, e.g async ({loginPage})=>......

03). Locators : I use getByRole and getBylabel as most cases

04). No hard waits. user playwright's auto-waiting and web-first assertions to handle slower elements loading and action execution 

05). Independedent tests : Every test start on fresh page and sets up what it needs itself. playwright give every tests a fresh browser-contexts so parellel run can do. also do not share cookies. 

Running the test (Commands)

npm install
npx playwright install
cp .env.example .env

npx playwright test                             
npx playwright test tests/login-page.spec.ts     
npx playwright test --headed                     
npx playwright show-report                       

Test Run on chromium browser. Other browser like Firefox and Webkit can be turned on in playwright.config.ts file. 
