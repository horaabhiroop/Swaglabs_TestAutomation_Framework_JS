/**
 * Page Object Manager to manage and provide instances of all page objects.
 * Uses lazy initialization pattern for efficient memory usage.
 */
class PageObjectManager {
    constructor(page) {
        this.page = page;
        this.loginPage = null;
        this.productsPage = null;
        this.cartPage = null;
        this.overviewPage = null;
        this.thankyouPage = null;
    }

    getLoginPage() {
        if (!this.loginPage) {
            const LoginPage = require('../pageobjects/LoginPage');
            this.loginPage = new LoginPage(this.page);
        }
        return this.loginPage;
    }

    getProductsPage() {
        if (!this.productsPage) {
            const ProductsPage = require('../pageobjects/ProductsPage');
            this.productsPage = new ProductsPage(this.page);
        }
        return this.productsPage;
    }

    getCartPage() {
        if (!this.cartPage) {
            const CartPage = require('../pageobjects/CartPage');
            this.cartPage = new CartPage(this.page);
        }
        return this.cartPage;
    }

    getOverviewPage() {
        if (!this.overviewPage) {
            const OverviewPage = require('../pageobjects/OverviewPage');
            this.overviewPage = new OverviewPage(this.page);
        }
        return this.overviewPage;
    }

    getThankyouPage() {
        if (!this.thankyouPage) {
            const ThankyouPage = require('../pageobjects/ThankyouPage');
            this.thankyouPage = new ThankyouPage(this.page);
        }
        return this.thankyouPage;
    }
}

module.exports = PageObjectManager;

