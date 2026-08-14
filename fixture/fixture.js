import {test as base, expect} from "@playwright/test"
import data from "../testdata/json/valid-cred.json"
import {LoginPage} from "../pages/login.page.js"
import { DashboardPage } from "../pages/dashboard.page.js"
import { RegistrationPage } from "../pages/registration.page.js"
import { CategoryPage } from "../pages/category.page.js"
import {CoursePage} from "../pages/course.page.js";



const test = base.extend({

    loginPage: async ({page}, use) => {

        const loginPage = new LoginPage(page);
        await use(loginPage);

    },

    loggedInUserAndLogout: async({page}, use) => {

        const loginPage = new LoginPage(page);
        page.goto("/login"); // or loginPage.goto("/login") -- as class LoginPage extends BasePage which has goto()
        
        await loginPage.loginToApplication(data.username, data.password);

        await use(loginPage);

        const dashboardPage = new DashboardPage(page);
        await dashboardPage.logoutFromApplication();
    },
    
    dashboardPage: async ({page}, use) => {

        await use(new DashboardPage(page));
    },

    registrationPage: async ({page}, use) => {

        return use(new RegistrationPage(page));
    },

    // Category Page fixture -depends on dashboardPage fixture
    categoryPage: async ({page, dashboardPage}, use) => {

        await dashboardPage.hoverOnManageLink();
        const newPage = await dashboardPage.clickOnManageCategoriesLink();

        const categoryPage = new CategoryPage(newPage);

        await use(categoryPage); // test runs here

        // Teardown — runs after test finishes, even on failure
        if (!newPage.isClosed()) {
            await newPage.close();
        }
        await page.bringToFront();
    },

    coursePage: async ({page}, use)=>{

        const coursePage=new CoursePage(page)

        await use(coursePage)

    }

})

export {test, expect}