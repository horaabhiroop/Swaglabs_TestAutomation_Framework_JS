const AbstractBasePage = require('../basepage/AbstractBasePage');
const WaitUtil = require('../utils/WaitUtil');

/**
 * ThankyouPage class representing the thank you page and its interactions.
 */
class ThankyouPage extends AbstractBasePage {
    constructor(page) {
        super(page);
        this.COMPLETE_HEADER = '.complete-header';
    }

    /**
     * Waits for the thank you page to load.
     * @returns {Promise<import('@playwright/test').Locator>} Complete header element
     */
    async waitForPageToLoad() {
        return await WaitUtil.waitForElementToBeVisible(this.page, this.COMPLETE_HEADER);
    }

    /**
     * Gets the confirmation message.
     * @returns {Promise<string>} Confirmation message text
     */
    async getConfirmationMsg() {
        return await this.page.locator(this.COMPLETE_HEADER).textContent();
    }
}

module.exports = ThankyouPage;

