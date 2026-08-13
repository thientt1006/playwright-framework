import { test, expect } from "@playwright/test";
import { BASE_URL, USERNAME, PASSWORD } from "../src/utils/envConfig";
import { ProductPage } from "../src/pages/ProductPage";
import { LoginPage } from "../src/pages/LoginPage";
import { CartPage } from "../src/pages/CartPage";
import { CheckoutPage } from "../src/pages/CheckoutPage";
import { checkoutData } from "../src/test-data/checkoutData";

test.describe("Checkout Page Validation", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await productPage.addFirstProductToCart();
    await productPage.clickOnCartLink();
  });

  test("Validate Checkout page URL and UI elements", async ({ page }) => {
    await cartPage.clickOnCheckoutButton();
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-one.html",
    );

    const checkoutElemetns = await checkoutPage.getCheckoutElements();
    await expect(checkoutElemetns.checkoutTitle).toBeVisible();
    await expect(checkoutElemetns.cancelBtn).toBeVisible();
    await expect(checkoutElemetns.continueBtn).toBeVisible();
  });

  test("Validate Cancel button functionality", async ({ page }) => {
    await cartPage.clickOnCheckoutButton();
    await checkoutPage.clickOnCancelButton();
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
  });

  test("Validate Continue button functionality", async ({ page }) => {
    await cartPage.clickOnCheckoutButton();

    await checkoutPage.fillCheckoutDetail(checkoutData);
    await checkoutPage.clickOnContinueButton();
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );
  });

  test("Validate the error when click on continue without data", async ({
    page,
  }) => {
    await cartPage.clickOnCheckoutButton();
    await checkoutPage.clickOnContinueButton();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toEqual(checkoutData.errorFirstNameMsg);
  });
});
