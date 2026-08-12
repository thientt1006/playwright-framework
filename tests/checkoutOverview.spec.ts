import { test, expect } from "@playwright/test";
import { BASE_URL, USERNAME, PASSWORD } from "../src/utils/envConfig";
import { ProductPage } from "../src/pages/ProductPage";
import { LoginPage } from "../src/pages/loginPage";
import { CartPage } from "../src/pages/CartPage";
import { CheckoutPage } from "../src/pages/CheckoutPage";
import { checkoutData } from "../src/test-data/checkoutData";
import { CheckoutOverviewPage } from "../src/pages/CheckoutOverviewPage";
import { productsToCart } from "../src/test-data/productsData";

test.describe("Checkout Overview Validation", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let checkoutOverviewPage: CheckoutOverviewPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await productPage.addSpecificProductToCart(productsToCart);
    await productPage.clickOnCartLink();
    await cartPage.clickOnCheckoutButton();
    await checkoutPage.fillCheckoutDetail(checkoutData);
    await checkoutPage.clickOnContinueButton();
  });

  test("Validate Checkout page URL and UI elements", async ({ page }) => {
    await expect(page).toHaveURL(
      "https://www.saucedemo.com/checkout-step-two.html",
    );

    const elements = await checkoutOverviewPage.getCheckoutOverviewElements();
    await expect(elements.checkoutOverviewTitle).toBeVisible();
    await expect(elements.cancelBtn).toBeVisible();
    await expect(elements.finishBtn).toBeVisible();
  });

  test("Validate Cancel button functionality", async ({ page }) => {
    await checkoutOverviewPage.clickOnCancelButton();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Validate item total calculation", async ({ page }) => {
    const overviewProducts = await checkoutOverviewPage.getOverviewProducts();
    const calculatedTotal = overviewProducts.reduce(
      (sum, { price }) => sum + parseFloat(price.replace("$", "")),
      0,
    );

    const UIItemTotal = await checkoutOverviewPage.getItemTotal();
    expect(calculatedTotal).toBeCloseTo(UIItemTotal, 2);
  });

  test("Validate final Total (itemTotal + Tax)", async ({ page }) => {
    const itemTotal = await checkoutOverviewPage.getItemTotal();
    const tax = await checkoutOverviewPage.getTax();
    const finalTotal = await checkoutOverviewPage.getTotal();
    expect(itemTotal + tax).toBe(finalTotal);
  });
});
