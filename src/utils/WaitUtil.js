const Constants = require('./Constants');

/**
 * Utility class for common wait operations in Playwright.
 * Provides reusable wait methods to reduce code duplication and improve maintainability.
 */
class WaitUtil {
    /**
     * Waits for an element to be visible.
     * @param {import('@playwright/test').Page} page - Playwright page object
     * @param {string} locator - The locator string
     * @returns {Promise<import('@playwright/test').Locator>} Locator once it becomes visible
     */
    static async waitForElementToBeVisible(page, locator) {
        const element = page.locator(locator);
        await element.waitFor({ state: 'visible', timeout: Constants.getTimeout() });
        return element;
    }

    /**
     * Waits for an element to be clickable.
     * @param {import('@playwright/test').Page} page - Playwright page object
     * @param {string} locator - The locator string
     * @returns {Promise<import('@playwright/test').Locator>} Locator once it becomes clickable
     */
    static async waitForElementToBeClickable(page, locator) {
        const element = page.locator(locator);
        await element.waitFor({ state: 'visible', timeout: Constants.getTimeout() });
        await element.waitFor({ state: 'attached', timeout: Constants.getTimeout() });
        return element;
    }

    /**
     * Waits for all elements matching the locator to be visible.
     * @param {import('@playwright/test').Page} page - Playwright page object
     * @param {string} locator - The locator string
     * @returns {Promise<import('@playwright/test').Locator>} Locator for all elements
     */
    static async waitForAllElementsVisible(page, locator) {
        const elements = page.locator(locator);
        await elements.first().waitFor({ state: 'visible', timeout: Constants.getTimeout() });
        return elements;
    }

    /**
     * Waits for an element to disappear (not visible).
     * @param {import('@playwright/test').Page} page - Playwright page object
     * @param {string} locator - The locator string
     * @returns {Promise<boolean>} true if element disappears within timeout
     */
    static async waitForElementToDisappear(page, locator) {
        try {
            await page.locator(locator).waitFor({ state: 'hidden', timeout: Constants.getTimeout() });
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * Waits for a specific duration.
     * @param {number} milliseconds - Number of milliseconds to wait
     */
    static async waitForMilliseconds(milliseconds) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }
}

module.exports = WaitUtil;

