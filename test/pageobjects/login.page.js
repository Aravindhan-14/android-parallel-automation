class LoginPage {

    get emailField() {
        return $('//android.widget.EditText[@hint="Email"]');
    }

    get passwordField() {
        return $('//android.widget.EditText[@hint="Password"]');
    }

    get loginButton() {
        return $('//android.widget.Button[@text="Login"]');
    }

    async login(email, password) {
        await this.emailField.waitForDisplayed({ timeout: 20000 });
        await this.emailField.setValue(email);

        await this.passwordField.waitForDisplayed({ timeout: 20000 });
        await this.passwordField.setValue(password);

        await this.loginButton.click();
    }
}

module.exports = new LoginPage();
