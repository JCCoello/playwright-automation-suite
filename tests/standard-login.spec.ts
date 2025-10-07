import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("login with valid user", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  const startTime = Date.now();
  await loginPage.loginAsStandardUser();
  await expect(page.getByText("Products")).toBeVisible();
  const endTime = Date.now();

  const duration = endTime - startTime;
  console.log(`Login took ${duration} milliseconds`);

  await expect(page).toHaveURL("https://www.saucedemo.com/v1/inventory.html");
});
