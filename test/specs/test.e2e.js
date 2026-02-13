const LoginPage = require('../pageobjects/login.page');

describe('Chit App Full Flow Test', () => {

    it('Login → Dashboard → Member → Group → Add Member → Logout', async () => {

        // ---------------------------
        // Wait App Load
        // ---------------------------
        await browser.pause(5000);

        // ---------------------------
        // LOGIN (Native Context)
        // ---------------------------
        await LoginPage.login('admin@gmail.com', '123456');
        await browser.pause(6000);

        // ---------------------------
        // SWITCH TO WEBVIEW
        // ---------------------------
        const contexts = await driver.getContexts();
        console.log("Available Contexts:", contexts);

        // Usually index 1 is WebView
        await driver.switchContext(contexts[1]);
        await browser.pause(3000);

        // ---------------------------
        // DASHBOARD VERIFY
        // ---------------------------
        await $('h2=Admin Dashboard').waitForDisplayed({ timeout: 20000 });

        // ---------------------------
        // MEMBER MANAGEMENT
        // ---------------------------
        const memberBtn = await $('button=Member Management');
        await memberBtn.waitForDisplayed({ timeout: 20000 });
        await memberBtn.click();

        await browser.pause(3000);

        // ---------------------------
        // GROUP MANAGEMENT
        // ---------------------------
        const groupBtn = await $('button=Chit Group Management');
        await groupBtn.waitForDisplayed({ timeout: 20000 });
        await groupBtn.click();

        await browser.pause(3000);

        // ---------------------------
        // ADD MEMBER
        // ---------------------------
        const addMemberBtn = await $('button=Add Member');
        await addMemberBtn.waitForDisplayed({ timeout: 20000 });
        await addMemberBtn.click();

        await browser.pause(2000);

        await $('input[placeholder="Full Name"]').setValue('Test User');
        await $('input[placeholder="Email"]').setValue('testuser@gmail.com');
        await $('input[placeholder="Group Name"]').setValue('Group A');
        await $('input[placeholder="Monthly Amount (₹)"]').setValue('1000');

        const saveBtn = await $('button=Save Member');
        await saveBtn.click();

        await browser.pause(3000);

        // ---------------------------
        // LOGOUT
        // ---------------------------
        const logoutBtn = await $('button=Logout');
        await logoutBtn.waitForDisplayed({ timeout: 20000 });
        await logoutBtn.click();

        await browser.pause(3000);

    });

});
