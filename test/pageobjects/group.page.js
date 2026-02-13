class GroupPage {

    get backBtn() {
        return $('~Navigate up');
    }

    async goBack() {
        await this.backBtn.waitForDisplayed();
        await this.backBtn.click();
    }
}

module.exports = new GroupPage();
