import { Page } from "@playwright/test";

export class LoginPage {
  private page: Page;
  private url = "https://www.saucedemo.com/v1/";

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async login(username: string, password: string) {
    await this.page.fill("#user-name", username);
    await this.page.fill("#password", password);
    await this.page.click("#login-button");
  }

  async loginAsStandardUser() {
    await this.login("standard_user", "secret_sauce");
  }

  async loginAsLockedOutUser() {
    await this.login("locked_out_user", "secret_sauce");
  }

  async loginAsPerformanceGlitchUser() {
    await this.login("performance_glitch_user", "secret_sauce");
  }

  async loginAsProblemUser() {
    await this.login("problem_user", "secret_sauce");
  }
}
