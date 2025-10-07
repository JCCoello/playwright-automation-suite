import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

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
  console.log(`Login took ${duration} milliseconds`);

  expect(duration).toBeLessThan(6000); // Expecting the login to take less than 6000ms
  expect(duration).toBeGreaterThan(5000); // Expecting the login to take more than 5000ms
});
