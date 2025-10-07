import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("login with valid user and broken images", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.loginAsProblemUser();
  await expect(page).toHaveURL("https://www.saucedemo.com/v1/inventory.html");

  // Check if the first product image is broken
  const image = page.locator(".inventory_item_img").first();
  const isLoaded = await image.evaluate((img: HTMLImageElement) => {
    return img.complete && img.naturalHeight !== 0;
  });
  expect(isLoaded).toBe(undefined); // We expect it to be broken!
});
