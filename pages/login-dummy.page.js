import { BasePage } from "./base.page.js";

export class LoginPage extends BasePage{

    constructor(page){

        super(page)
        this.page = page;
        this.usernameField = page.getByRole('textbox', {name: "Enter Email"});
        this.passwordField = page.getByRole('textbox', {name: "Enter Password"});
        this.signInButton = page.getByRole('button', "name: Sign in");
        this.errorMessage = page.locator(".errorMessage");
        this.newUserSignUpLink = page.getByRole('link', {name: 'New user? Signup'})
    }

    async loginToApplication(username, password){

        await this.fill(this.usernameField, username);
        //await this.usernameField.fill(username);

        await this.fill(this.passwordField, password);
        //await this.passwordField.fill(password);

        await this.click(this.signInButton);
        //await this.signInButton.click();
    }

    async getErrorMessage(){

        return await this.errorMessage.textContent();
    }


    async clickSignUpLink(){

        await this.click(this.newUserSignUpLink)
    }

}