import { test, expect } from "@playwright/test";

/**
 * Generated from user story: User logs in with valid credentials
 */
test.describe("User Login", () => {
  test("user login with valid credentials", async ({ page }) => {
    // Navigate to login page
    await page.goto("/login");

    // Fill in credentials
    await page.fill("#username", "testuser");
    await page.fill("#password", "password");

    // Click login button
    await page.click("#login");

    // Verify successful login - redirected to dashboard
    await expect(page).toHaveURL("/dashboard");
  });
});
