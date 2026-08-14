import {test, expect} from '../../fixture/fixture.js';
import data from "../../testdata/json/valid-cred.json"
import dataset from "../../testdata/json/invalid-cred.json"


test.describe("Login Test Scenarios", () => {

    test("Login with valid credentials", async ({ page, loginPage, dashboardPage }) => {
        
        await page.goto('/login');

        await loginPage.loginToApplication(data.username, data.password)
        await expect(page).not.toHaveURL("/login");

        await dashboardPage.logoutFromApplication();
        await expect(page).toHaveURL("/login");

    });

    for(let i=0; i<dataset.length; i++){

        test(`Login with valid credentials ${dataset[i].id}`, async ({ page, loginPage }) => {
        
        await page.goto('/login');

        await loginPage.loginToApplication(dataset[i].username, dataset[i].password)

        await expect(await loginPage.getErrorMessage()).toBe(dataset[i].errorMessage)

        });
    }

})

/*
Here, we are using page fixture also along with custom fixtures loginPage and dashboardPage as page is the default fixture 
available with test. And we are extending test to have some other fixtures as well. SO, we can use all the default fixtures 
provided by @playwright/test and along with that we can also use other custom fixtures.
*/