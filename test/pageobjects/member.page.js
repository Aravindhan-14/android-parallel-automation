class MemberPage {

    get addMemberBtn() {
        return $('~Add Member');
    }

    get nameField() {
        return $('id=com.chitapp:id/memberName');
    }

    get saveBtn() {
        return $('~Save');
    }

    async addMember(name) {
        await this.addMemberBtn.waitForDisplayed();
        await this.addMemberBtn.click();

        await this.nameField.waitForDisplayed();
        await this.nameField.setValue(name);

        await this.saveBtn.click();
    }
}

module.exports = new MemberPage();
