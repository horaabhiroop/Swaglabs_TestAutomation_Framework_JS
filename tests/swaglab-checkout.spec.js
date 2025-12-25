const { test, expect } = require('@playwright/test');
const ConfigLoader = require('../src/utils/ConfigLoader');
const PageObjectManager = require('../src/managers/PageObjectManager');
const Constants = require('../src/utils/Constants');
const WaitUtil = require('../src/utils/WaitUtil');

/**
 * SwagLabCheckoutTest contains test methods to perform a complete checkout process 
 * on the Swag Labs application.
 */
test.describe('Swag Labs Checkout Flow', () => {
    let testData;
    let actualTotal = 0;

    test.beforeAll(async () => {
        // Load test data once for all tests
        testData = ConfigLoader.loadTestData();
    });

    test('Complete Checkout Flow', async ({ page }) => {
        const pageManager = new PageObjectManager(page);
        
        // Navigate to application
        await page.goto(process.env.APP_URL || 'https://www.saucedemo.com/');

        // Step 1: Login
        const loginPage = pageManager.getLoginPage();
        await loginPage.waitForPageToLoad();
        
        const username = testData.credentials.username;
        const password = testData.credentials.password;
        
        await loginPage.setCredentials(username, password);
        await loginPage.clickLoginBtn();
        
        const productsPage = await loginPage.isLoginSuccessful();
        expect(productsPage).not.toBeNull();
        await WaitUtil.waitForMilliseconds(1000); // Delay after login

        // Step 2: Add products to cart
        await productsPage.addRandomItem(3);
        actualTotal = productsPage.getTotalOfAddedProductsWithTax();
        await WaitUtil.waitForMilliseconds(1000); // Delay after adding products
        
        const cartPage = await productsPage.goToCart();
        expect(cartPage).not.toBeNull();
        await WaitUtil.waitForMilliseconds(1000); // Delay after navigating to cart

        // Step 3: Checkout
        await cartPage.clickCheckout();
        await WaitUtil.waitForMilliseconds(1000); // Delay after clicking checkout
        
        const firstname = testData.user_details.firstname;
        const lastname = testData.user_details.lastname;
        const zipcode = testData.user_details.zipcode;
        
        await cartPage.fillUserDetails(firstname, lastname, zipcode);
        await WaitUtil.waitForMilliseconds(1000); // Delay after filling details
        const overviewPage = await cartPage.goToOverview();
        expect(overviewPage).not.toBeNull();
        await WaitUtil.waitForMilliseconds(1000); // Delay after navigating to overview

        // Step 4: Assert total
        const total = await overviewPage.getTotal();
        console.log('Total: ' + total);
        expect(total).toBe(actualTotal);
        await WaitUtil.waitForMilliseconds(1000); // Delay before finishing
        
        const thankyouPage = await overviewPage.clickFinish();
        expect(thankyouPage).not.toBeNull();
        await WaitUtil.waitForMilliseconds(1000); // Delay after finishing

        // Step 5: Verify order success
        const confirmationMsg = await thankyouPage.getConfirmationMsg();
        expect(confirmationMsg).toBe(Constants.CONFIRMATION_MESSAGE);
    });
});

