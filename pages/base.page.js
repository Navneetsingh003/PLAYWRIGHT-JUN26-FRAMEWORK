export class BasePage{

    constructor(page){

        this.page = page
    }

    async goto(url){
        
        await this.page.goto(url);
    }

    async click(locator){

        await locator.click();
    }

    async fill(locator, value){

        await locator.fill(value);
    }

    async selectOption(locator, value){

        await locator.selectOption(value);
    }

    async hover(locator){

        await locator.hover({ force: true });
    }

    async acceptDialogWithPrompt(locator, text){

        this.page.once("dialog", async dialog => {

            await dialog.accept(text)
        })

        await this.click(locator)
    }

    async clickAndWaitForNewPage(locator){

        const [newPage] = await Promise.all(

            [
                this.page.context().waitForEvent("page"), // or popup

                this.click(locator)
            ]
        )

        return newPage
        
        
    }

}