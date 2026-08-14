import {test, expect} from "../../fixture/fixture.js";
import { CategoryPage } from "../../pages/category.page.js";

test.describe("Manage Category - Create, Edit and Delete Category", () => {

    test("Category All actions Test", async ({page, loggedInUserAndLogout, categoryPage}) => {

        // Add New Category
        
        await categoryPage.clickOnAddNewCategoryButton("GenAI");
        await expect(await categoryPage.categoryInTable("GenAI")).toBeVisible();

        //Update Category
        await categoryPage.clickOnUpdateCategory("GenAI", "AgenticAI");
        await expect(await categoryPage.categoryInTable("AgenticAI")).toBeVisible();

        //Delete Category
        await categoryPage.clickOnDeleteButton("AgenticAI");
        await categoryPage.clickOnDeletePopUp();
        await expect(await categoryPage.categoryInTable("AgenticAI")).not.toBeVisible();

        // Close the new Page
        await categoryPage.page.close(); // optional

        await page.bringToFront(); // optional

    })
})