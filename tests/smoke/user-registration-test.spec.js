import {test, expect} from "../../fixture/fixture.js"
import users from "../../testdata/json/users-registration.json"

test.describe("User Registration Scenarios", () => {

    for(let i=0; i<users.length; i++){

        test(`User Registration Test ${users[i].testid}`, async ({page, loginPage, registrationPage}) => {

            await page.goto("/login");

            await loginPage.clickSignUpLink();

            await registrationPage.enterName(users[i].name);
            await registrationPage.enterEmail(`${users[i].email}_${Date.now()}@email.com`);
            await registrationPage.enterPassword(users[i].password);
            await registrationPage.selectInterest();
            await registrationPage.selectGender();
            await registrationPage.selectState(users[i].state);
            await registrationPage.selectHobbies(users[i].hobbies);
            await registrationPage.clickSignUpButton();

            await expect(page.getByText("Signup successfully, Please login!")).toBeVisible();

        })
    }
})