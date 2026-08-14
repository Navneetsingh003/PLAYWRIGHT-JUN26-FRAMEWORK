import { BasePage } from "./base.page";

export class RegistrationPage extends BasePage{

    constructor(page){

        super(page);
        this.name = page.getByPlaceholder("Name");
        this.email = page.getByRole('textbox', {name: "Email"})
        this.password = page.getByPlaceholder("Password")
        this.interest = page.getByText("JMeter", {exact: true})
        this.gender = page.locator("#gender1")
        this.state = page.locator("#state")
        this.hobbies = page.locator("#hobbies")
        this.signUpButton = page.getByRole("button", {name: "Sign up"})

    }

    async enterName(name){

        await this.fill(this.name, name)
    }

    async enterEmail(email){

        await this.fill(this.email, email)
    }

    async enterPassword(password){

        await this.fill(this.password, password)
    }

    async selectInterest(){

        await this.click(this.interest)
    }

    async selectGender(){

        await this.click(this.gender)
    }

    async selectState(state){

        await this.selectOption(this.state, state)
    }

    async selectHobbies(hobbies){

        await this.selectOption(this.hobbies, hobbies)
    }

    async clickSignUpButton(){

        this.click(this.signUpButton)
    }
}