const AbstractBasePage = require('../basepage/AbstractBasePage');
const WaitUtil = require('../utils/WaitUtil');
const CartPage = require('./CartPage');
const Constants = require('../utils/Constants');

/**
 * ProductsPage class representing the products page and its interactions.
 */
class ProductsPage extends AbstractBasePage {
    constructor(page) {
        super(page);
        this.INVENTORY_CONTAINER = '#inventory_container';
        this.INVENTORY_ITEMS = '.inventory_item';
        this.CART_ICON = '.shopping_cart_link';
        this.total = 0;
    }

    /**
     * Waits for the products page to load.
     * @returns {Promise<import('@playwright/test').Locator>} Inventory container element
     */
    async waitForPageToLoad() {
        const locator = this.page.locator(this.INVENTORY_CONTAINER).first();
        await locator.waitFor({ state: 'visible', timeout: Constants.getTimeout() });
        return locator;
    }

    /**
     * Adds random items to cart.
     * @param {number} n - Number of items to add
     */
    async addRandomItem(n) {
        const items = await this.page.locator(this.INVENTORY_ITEMS).all();
        
        // Shuffle array
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }

        for (let i = 0; i < n && i < items.length; i++) {
            const item = items[i];
            const itemName = await item.locator('.inventory_item_name').textContent();
            const itemPrice = await item.locator('.inventory_item_price').textContent();
            const price = parseFloat(itemPrice.replace('$', ''));
            
            await item.locator('button').click();
            this.total += price;
            
            console.log(`Selected Item ${i + 1}: ${itemName} has price: ${itemPrice}`);
        }
    }

    /**
     * Gets the total of added products.
     * @returns {number} Total price
     */
    getTotalOfAddedProductsWithTax() {
        return this.total;
    }

    /**
     * Navigates to cart page.
     * @returns {Promise<CartPage|null>} CartPage instance if navigation successful
     */
    async goToCart() {
        await this.page.click(this.CART_ICON);
        const cartPage = new CartPage(this.page);
        const isDisplayed = await cartPage.waitForPageToLoad().then(() => true).catch(() => false);
        return isDisplayed ? cartPage : null;
    }
}

module.exports = ProductsPage;

