import { test, expect } from "@playwright/test";
import { BASE_URL, USERNAME, PASSWORD } from "../src/utils/envConfig";
import { ProductPage } from "../src/pages/ProductPage";
import { LoginPage } from "../src/pages/loginPage";
import { productsToCart } from "../src/test-data/productsData";
import { CartPage } from "../src/pages/CartPage";

test.describe("Cart Page Validation", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Validate Cart page URL and UI elements", async ({ page }) => {
    await productPage.addFirstProductToCart();
    await productPage.clickOnCartLink();

    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
    const ui = await cartPage.getCartPageElements();
    await expect(ui.cartTitle).toBeVisible();
    await expect(ui.shoppingCart).toBeVisible();
    await expect(ui.checkout).toBeVisible();
  });

  test("Validate Continue Shopping functionality", async ({ page }) => {
    await productPage.addFirstProductToCart();
    await productPage.clickOnCartLink();
    await cartPage.clickOnContinueShopping();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Validate first product in the Cart page", async () => {
    const firstProduct = await productPage.getFirstProductDetail();
    await productPage.addFirstProductToCart();
    await productPage.clickOnCartLink();

    const cartProducts = await cartPage.getCartProducts();
    expect(cartProducts[0]).toEqual(firstProduct);
  });

  test("Validate all products added in the Cart page", async () => {
    const allProductDetail = await productPage.getAllProductDetail();
    await productPage.addAllProductToCart();
    await productPage.clickOnCartLink();

    const cartProducts = await cartPage.getCartProducts();
    expect(cartProducts).toEqual(allProductDetail);
  });

  test("Validate specific products added to the Cart page", async () => {
    const specificProduct =
      await productPage.getSpecificProductDetail(productsToCart);
    await productPage.addSpecificProductToCart(productsToCart);
    await productPage.clickOnCartLink();

    const cartProducts = await cartPage.getCartProducts();
    expect(cartProducts).toEqual(specificProduct);
  });

  test("Validate remove product functionality", async () => {
    await productPage.addAllProductToCart();
    await productPage.clickOnCartLink();

    const intinialProducts = await cartPage.getCartProducts();
    expect(intinialProducts.length).toBeGreaterThan(0);

    await cartPage.removeFirstProduct();

    const updateCartProducts = await cartPage.getCartProducts();
    expect(updateCartProducts.length).toBe(intinialProducts.length - 1);
  });

  test("Validate remove all products", async () => {
    await productPage.addAllProductToCart();
    await productPage.clickOnCartLink();

    const intinialProducts = await cartPage.getCartProducts();
    expect(intinialProducts.length).toBeGreaterThan(0);

    await cartPage.removeAllProduct();

    const updateCartProducts = await cartPage.getCartProducts();
    expect(updateCartProducts.length).toBe(0);
  });

  test("Validate remove specific products", async () => {
    await productPage.addAllProductToCart();
    await productPage.clickOnCartLink();

    const intinialProducts = await cartPage.getCartProducts();
    expect(intinialProducts.length).toBeGreaterThan(0);

    await cartPage.removeSpecificProducts(productsToCart);

    const updateCartProducts = await cartPage.getCartProducts();
    expect(updateCartProducts.length).toBe(
      intinialProducts.length - productsToCart.length,
    );
  });
});
