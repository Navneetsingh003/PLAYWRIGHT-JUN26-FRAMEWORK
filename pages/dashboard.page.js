import { BasePage } from "./base.page.js";

export class DashboardPage extends BasePage{

    constructor(page){

        super(page)
        this.page = page;
        this.menuIcon = page.getByRole('img', {name: 'menu'});
        this.signOut = page.getByRole('button', {name: 'Sign out'});
        this.manageLink = page.getByText('Manage', {exact: true});
        this.managecategoriesLink = page.getByRole('link', { name: 'Manage Categories' })
    }

    async logoutFromApplication(){

        await this.click(this.menuIcon)
        await this.click(this.signOut)

    }

    async hoverOnManageLink(){

        await this.hover(this.manageLink)
    }

    async clickOnManageCategoriesLink(){

        const newPage = await this.clickAndWaitForNewPage(this.managecategoriesLink)

        return newPage;
    }
}