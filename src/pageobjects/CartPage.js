const AbstractBasePage = require('../basepage/AbstractBasePage');
const WaitUtil = require('../utils/WaitUtil');
const OverviewPage = require('./OverviewPage');

/**
 * CartPage class representing the shopping cart page and its interactions.
 */
class CartPage extends AbstractBasePage {
    constructor(page) {
        super(page);
        this.YOUR_CART_HEADING = '.title';
        this.CHECKOUT_BTN = '#checkout';
        this.FIRSTNAME = '#first-name';
        this.LASTNAME = '#last-name';
        this.ZIPCODE = '#postal-code';
        this.CONTINUE_BTN = '#continue';
    }

    /**
     * Waits for the cart page to load.
     * @returns {Promise<import('@playwright/test').Locator>} Cart heading element
     */
    async waitForPageToLoad() {
        return await WaitUtil.waitForElementToBeVisible(this.page, this.YOUR_CART_HEADING);
    }

    /**
     * Clicks the checkout button.
     */
    async clickCheckout() {
        await WaitUtil.waitForElementToBeClickable(this.page, this.CHECKOUT_BTN);
        await this.page.click(this.CHECKOUT_BTN);
    }

    /**
     * Fills user details in checkout form.
     * @param {string} firstName - First name
     * @param {string} lastName - Last name
     * @param {string} zipCode - Zip code
     */
    async fillUserDetails(firstName, lastName, zipCode) {
        await WaitUtil.waitForElementToBeClickable(this.page, this.FIRSTNAME);
        await this.page.fill(this.FIRSTNAME, firstName);
        await this.page.fill(this.LASTNAME, lastName);
        await this.page.fill(this.ZIPCODE, zipCode);
    }

    /**
     * Navigates to overview page.
     * @returns {Promise<OverviewPage|null>} OverviewPage instance if navigation successful
     */
    async goToOverview() {
        await this.page.click(this.CONTINUE_BTN);
        const overviewPage = new OverviewPage(this.page);
        const isDisplayed = await overviewPage.waitForPageToLoad().then(() => true).catch(() => false);
        return isDisplayed ? overviewPage : null;
    }
}

module.exports = CartPage;

