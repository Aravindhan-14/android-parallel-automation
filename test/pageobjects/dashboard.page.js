class DashboardPage {

    get memberManagement() {
        return $('~Member Management');   // accessibility id
    }

    get groupManagement() {
        return $('~Group Management');
    }

    get logoutBtn() {
        return $('~Logout');
    }

    async openMember() {
        await this.memberManagement.waitForDisplayed();
        await this.memberManagement.click();
    }

    async openGroup() {
        await this.groupManagement.waitForDisplayed();
        await this.groupManagement.click();
    }

    async logout() {
        await this.logoutBtn.waitForDisplayed();
        await this.logoutBtn.click();
    }
}

module.exports = new DashboardPage();
