const AbstractBasePage = require('../basepage/AbstractBasePage');
const WaitUtil = require('../utils/WaitUtil');
const ThankyouPage = require('./ThankyouPage');

/**
 * OverviewPage class representing the overview page and its interactions.
 */
class OverviewPage extends AbstractBasePage {
    constructor(page) {
        super(page);
        this.TOTAL_TEXT = '.summary_subtotal_label';
        this.FINISH_BTN = '#finish';
    }

    /**
     * Waits for the overview page to load.
     * @returns {Promise<import('@playwright/test').Locator>} Total text element
     */
    async waitForPageToLoad() {
        return await WaitUtil.waitForElementToBeVisible(this.page, this.TOTAL_TEXT);
    }

    /**
     * Gets the total amount from the page.
     * @returns {Promise<number>} Total amount
     */
    async getTotal() {
        const totalText = await this.page.locator(this.TOTAL_TEXT).textContent();
        const number = totalText.split(':')[1].trim().replace('$', '');
        return parseFloat(number);
    }

    /**
     * Clicks finish button and navigates to thank you page.
     * @returns {Promise<ThankyouPage|null>} ThankyouPage instance if navigation successful
     */
    async clickFinish() {
        await WaitUtil.waitForElementToBeClickable(this.page, this.FINISH_BTN);
        await this.page.click(this.FINISH_BTN);
        const thankyouPage = new ThankyouPage(this.page);
        const isDisplayed = await thankyouPage.waitForPageToLoad().then(() => true).catch(() => false);
        return isDisplayed ? thankyouPage : null;
    }
}

module.exports = OverviewPage;

