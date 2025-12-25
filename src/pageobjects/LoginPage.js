const AbstractBasePage = require('../basepage/AbstractBasePage');
const WaitUtil = require('../utils/WaitUtil');
const ProductsPage = require('./ProductsPage');

/**
 * LoginPage class representing the login page and its interactions.
 */
class LoginPage extends AbstractBasePage {
    constructor(page) {
        super(page);
        this.USERNAME_FIELD = '#user-name';
        this.PASSWORD_FIELD = '#password';
        this.LOGIN_BTN = '#login-button';
        this.LOGIN_FORM = '#login_button_container';
    }

    /**
     * Waits for the login page to load.
     * @returns {Promise<import('@playwright/test').Locator>} Login form element
     */
    async waitForPageToLoad() {
        return await WaitUtil.waitForElementToBeVisible(this.page, this.LOGIN_FORM);
    }

    /**
     * Sets login credentials.
     * @param {string} username - Username to enter
     * @param {string} password - Password to enter
     */
    async setCredentials(username, password) {
        await WaitUtil.waitForElementToBeClickable(this.page, this.USERNAME_FIELD);
        await this.page.fill(this.USERNAME_FIELD, username);
        await this.page.fill(this.PASSWORD_FIELD, password);
    }

    /**
     * Clicks the login button.
     */
    async clickLoginBtn() {
        await this.page.click(this.LOGIN_BTN);
    }

    /**
     * Verifies if login was successful and returns ProductsPage.
     * @returns {Promise<ProductsPage|null>} ProductsPage instance if login successful, null otherwise
     */
    async isLoginSuccessful() {
        const productsPage = new ProductsPage(this.page);
        const isDisplayed = await productsPage.waitForPageToLoad().then(() => true).catch(() => false);
        return isDisplayed ? productsPage : null;
    }
}

module.exports = LoginPage;

