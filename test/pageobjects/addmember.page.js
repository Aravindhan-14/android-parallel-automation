class AddMemberPage {

    get fullName() {
        return $('//android.widget.EditText[@text="Full Name"]');
    }

    get email() {
        return $('//android.widget.EditText[@text="Email"]');
    }

    get group() {
        return $('//android.widget.EditText[@text="Group Name"]');
    }

    get amount() {
        return $('//android.widget.EditText[contains(@text,"Monthly")]');
    }

    get saveBtn() {
        return $('//android.widget.Button[@text="Save Member"]');
    }

    async addMember(name, email, group, amount) {
        await this.fullName.setValue(name);
        await this.email.setValue(email);
        await this.group.setValue(group);
        await this.amount.setValue(amount);
        await this.saveBtn.click();
    }
}

module.exports = new AddMemberPage();
