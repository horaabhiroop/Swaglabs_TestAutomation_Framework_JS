const WaitUtil = require('../utils/WaitUtil');
const Constants = require('../utils/Constants');

/**
 * Abstract base page class that provides common functionality for all page objects.
 */
class AbstractBasePage {
    /**
     * @param {import('@playwright/test').Page} page - Playwright page object
     */
    constructor(page) {
        this.page = page;
        this.timeout = Constants.getTimeout();
    }

    /**
     * Waits for the page to load. Must be implemented by child classes.
     * @returns {Promise<import('@playwright/test').Locator>} Element that indicates page is loaded
     */
    async waitForPageToLoad() {
        throw new Error('waitForPageToLoad() must be implemented by child class');
    }
}

module.exports = AbstractBasePage;

