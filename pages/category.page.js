import { BasePage } from "./base.page.js";

export class CategoryPage extends BasePage{

    constructor(page){

        super(page);
        this.page = page;
        this.addNewcategoryButton = page.getByRole('button', { name: 'Add New Category ' });
        this.deletePopUp = page.locator("//div[text()='Delete Category']//following::button[text()='Delete']")

    }

    async clickOnAddNewCategoryButton(categoryName){

        this.acceptDialogWithPrompt(this.addNewcategoryButton, categoryName)
    }

    async categoryInTable(categoryName){

        return this.page.getByText(`${categoryName}`, {exact: true})
    }

    async clickOnUpdateCategory(oldCategory, newCategory){

        const updateButton = this.page.locator(`//td[text()='${oldCategory}']//following::button[normalize-space()='Update'][1]`)

        await this.acceptDialogWithPrompt(updateButton, newCategory)
    }

    async clickOnDeleteButton(category){

        const deleteButton = this.page.locator(`//td[text()='${category}']//following::button[normalize-space()='Delete'][1]`)
        await this.click(deleteButton)
    }

    async clickOnDeletePopUp(){

        await this.click(this.deletePopUp)
    }


}   