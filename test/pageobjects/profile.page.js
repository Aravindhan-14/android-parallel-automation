class ProfilePage {

    get logoutBtn() { return $('~logoutButton') }

    async logout() {
        await this.logoutBtn.click()
    }
}

module.exports = new ProfilePage()
