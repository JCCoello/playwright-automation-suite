import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("login with invalid user", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.loginAsLockedOutUser();
  await expect(page.locator("[data-test='error']")).toContainText("locked out");
});
