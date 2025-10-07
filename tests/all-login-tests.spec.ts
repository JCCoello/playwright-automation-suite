import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { log } from "console";

test.describe("Login Functionality Tests", () => {
  test("login with valid user", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();
    await expect(page).toHaveURL("https://www.saucedemo.com/v1/inventory.html");
  });
  test("login with invalid user", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsLockedOutUser();
    await expect(page.locator("[data-test='error']")).toContainText(
      "locked out"
    );
  });
  test("login with valid user slowly", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await page.fill("#user-name", "performance_glitch_user");
    await page.fill("#password", "secret_sauce");

    const startTime = Date.now();
    await page.click("#login-button");
    await expect(page.getByText("Products")).toBeVisible();
    const endTime = Date.now();

    const duration = endTime - startTime;

    expect(duration).toBeLessThan(6000); // Expecting the login to take less than 6000ms
    expect(duration).toBeGreaterThan(5000); // Expecting the login to take more than 5000ms
  });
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
});
