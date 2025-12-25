const { chromium, firefox, webkit } = require('@playwright/test');
require('dotenv').config();

/**
 * BrowserFactory class to create browser instances based on configuration.
 */
class BrowserFactory {
    /**
     * Creates a browser instance based on configuration.
     * @returns {Promise<import('@playwright/test').Browser>} Browser instance
     */
    static async createBrowser() {
        const browserName = (process.env.BROWSER || 'chrome').toLowerCase();
        const headless = process.env.HEADLESS === 'true';

        const launchOptions = {
            headless: headless,
            args: ['--start-maximized']
        };

        switch (browserName) {
            case 'firefox':
                return await firefox.launch(launchOptions);
            case 'webkit':
            case 'safari':
                return await webkit.launch(launchOptions);
            case 'chrome':
            case 'chromium':
            default:
                return await chromium.launch(launchOptions);
        }
    }

    /**
     * Creates a browser context with default settings.
     * @param {import('@playwright/test').Browser} browser - Browser instance
     * @returns {Promise<import('@playwright/test').BrowserContext>} Browser context
     */
    static async createContext(browser) {
        return await browser.newContext({
            viewport: null, // Maximize
        });
    }
}

module.exports = BrowserFactory;

