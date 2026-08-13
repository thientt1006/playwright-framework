import { test, expect } from "@playwright/test";
import { BASE_URL, USERNAME, PASSWORD } from "../src/utils/envConfig";
import { ProductPage } from "../src/pages/ProductPage";
import { LoginPage } from "../src/pages/LoginPage";
import { productsToCart } from "../src/test-data/productsData";

test.describe("Product Page Validation", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Validate Logout function", async () => {
    productPage.logout();
    await expect(loginPage.loginBtn).toBeVisible();
  });

  test("Valdiate About page and navigate back", async ({ page }) => {
    await productPage.openAboutPage();

    await expect(productPage.bookDemoBtn).toBeVisible();
    await expect(productPage.startFreeBtn).toBeVisible();
    await page.goBack();
    await expect(productPage.settingIcon).toBeVisible();
  });

  test("Valdiate product page", async () => {
    await productPage.validateAllProductsDisplayed();
    await productPage.addFirstProductToCart();
    await productPage.addAllProductToCart();
  });

  test("Valdiate adding some specific products to cart", async () => {
    await productPage.addSpecificProductToCart(productsToCart);
  });

  test("Filter product by name A to Z", async () => {
    await productPage.filterByNameAtoZ();
    const names = await productPage.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test("Filter product by name Z to A", async () => {
    await productPage.filterByNameZtoA();
    const names = await productPage.getProductNames();
    const sortedName = [...names].sort().reverse();
    expect(names).toEqual(sortedName);
  });

  test("Filter product by price Low to High", async () => {
    await productPage.filterByPriceLowToHigh();
    const prices = await productPage.getProductPrices();
    const sortedPrice = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrice);
  });

  test("Filter product by price High to Low", async () => {
    await productPage.filterByPriceHighToLow();
    const prices = await productPage.getProductPrices();
    const sortedPrice = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrice);
  });
});
