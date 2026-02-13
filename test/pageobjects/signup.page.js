class SignupPage {

    get signupBtn() { return $('~signupButton') }
    get emailInput() { return $('~emailInput') }
    get passwordInput() { return $('~passwordInput') }
    get createBtn() { return $('~createAccountButton') }

    async signup(email, password) {
        await this.signupBtn.click()
        await this.emailInput.setValue(email)
        await this.passwordInput.setValue(password)
        await this.createBtn.click()
    }
}

module.exports = new SignupPage()
