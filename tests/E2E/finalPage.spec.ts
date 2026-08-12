import { test, expect } from "@playwright/test";
import { BASE_URL, USERNAME, PASSWORD } from "../../src/utils/envConfig";
import { ProductPage } from "../../src/pages/ProductPage";
import { LoginPage } from "../../src/pages/loginPage";
import { CartPage } from "../../src/pages/CartPage";
import { CheckoutPage } from "../../src/pages/CheckoutPage";
import { checkoutData } from "../../src/test-data/checkoutData";
import { CheckoutOverviewPage } from "../../src/pages/CheckoutOverviewPage";
import { productsToCart } from "../../src/test-data/productsData";
import { FinalPage } from "../../src/pages/FinalPage";

test.describe("Final Page Validation", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let checkoutOverviewPage: CheckoutOverviewPage;
  let finalPage: FinalPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    finalPage = new FinalPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await productPage.addSpecificProductToCart(productsToCart);
    await productPage.clickOnCartLink();
    await cartPage.clickOnCheckoutButton();
    await checkoutPage.fillCheckoutDetail(checkoutData);
    await checkoutPage.clickOnContinueButton();
    await checkoutOverviewPage.clickOnFinishButton();
  });

  test("Validate Final page URL and UI elements", async ({ page }) => {
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-complete.html",
    );

    const elements = await finalPage.getFinalPageElements();
    await expect(elements.checkoutCompleteTitle).toBeVisible();
    await expect(elements.successMsg).toBeVisible();
    await expect(elements.backHomeBtn).toBeVisible();
    await expect(elements.generatePdfOrderBtn).toBeVisible();
  });

  test("Validate success message", async ({ page }) => {
    const successMsg = await finalPage.getSuccessMsgText();
    expect(successMsg).toBe("Thank you for your order!");
  });

  test("Validate BackHome button", async ({ page }) => {
    await finalPage.clickOnBackHomeButton();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });
});
