/**
 * DriverFactory class to manage browser/page instances in a thread-safe manner.
 * Uses AsyncLocalStorage for async context management (similar to ThreadLocal in Java).
 */
const { AsyncLocalStorage } = require('async_hooks');

class DriverFactory {
    static #storage = new AsyncLocalStorage();

    /**
     * Gets the current page instance.
     * @returns {import('@playwright/test').Page} Current page instance
     */
    static getPage() {
        const page = DriverFactory.#storage.getStore();
        if (!page) {
            throw new Error('Page has not been set. Please set page using DriverFactory.setPage()');
        }
        return page;
    }

    /**
     * Sets the current page instance.
     * @param {import('@playwright/test').Page} page - Page instance to set
     */
    static setPage(page) {
        DriverFactory.#storage.enterWith(page);
    }

    /**
     * Runs a function with the provided page context.
     * @param {import('@playwright/test').Page} page - Page instance
     * @param {Function} fn - Function to run with the page context
     * @returns {Promise<any>} Result of the function
     */
    static async runWithPage(page, fn) {
        return await DriverFactory.#storage.run(page, fn);
    }

    /**
     * Removes the current page instance.
     */
    static removePage() {
        // AsyncLocalStorage doesn't have a remove method, but we can clear by exiting context
        // In practice, this is handled by the test framework lifecycle
    }
}

module.exports = DriverFactory;

