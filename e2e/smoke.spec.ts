import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Ghuri landing", () => {
  test("home loads with the hero headline", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Bill it. Get paid. Go fly." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Get Ghuri", exact: true })).toBeVisible();
    await expect(page.getByText("Demo concept · No real money moves")).toBeVisible();
  });

  test("invoice demo completes and lands in taka", async ({ page }) => {
    await page.goto("/");
    const invoice = page.locator("#gh-invoice");
    await invoice.scrollIntoViewIfNeeded();
    // Autoplay or a manual click both end in the paid state; wait for it either way.
    await expect(page.getByRole("button", { name: "Send another" })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/landed as ৳/)).toBeVisible();
    await expect(page.getByText("28% moved to your tax pot")).toBeVisible();
    await page.getByRole("button", { name: "Send another" }).click();
    await expect(page.getByRole("button", { name: "Send invoice" })).toBeVisible();
  });

  test("currency switch updates the balance", async ({ page }) => {
    await page.goto("/");
    const currency = page.locator("#gh-currency");
    await currency.scrollIntoViewIfNeeded();
    await page.getByRole("radio", { name: "EUR" }).click();
    await expect(currency.locator('[aria-label^="€13,699"]')).toBeVisible();
    await expect(page.getByText("Sample rates — not live FX")).toBeVisible();
    await page.getByRole("radio", { name: "BDT" }).click();
    await expect(currency.locator('[aria-label="৳1,824,050"]')).toBeVisible();
  });

  test("FAQ opens and closes", async ({ page }) => {
    await page.goto("/");
    const faq = page.locator("#gh-faq");
    await faq.scrollIntoViewIfNeeded();
    const button = page.getByRole("button", { name: "Is Ghuri a real bank?" });
    // First question starts open.
    await expect(page.getByText("Ghuri is a demo concept")).toBeVisible();
    await button.click();
    await expect(page.getByText("Ghuri is a demo concept")).toBeHidden();
    await button.click();
    await expect(page.getByText("Ghuri is a demo concept")).toBeVisible();
  });

  test("pricing toggle changes prices", async ({ page }) => {
    await page.goto("/");
    const pricing = page.locator("#gh-pricing");
    await pricing.scrollIntoViewIfNeeded();
    // Yearly is the default: Uraan ৳749/mo, billed ৳8,988 a year.
    await expect(pricing.getByLabel("749", { exact: true })).toBeVisible();
    await expect(page.getByText("billed ৳8,988 a year")).toBeVisible();
    await page.getByRole("switch").click();
    await expect(pricing.getByLabel("899", { exact: true })).toBeVisible();
    await expect(page.getByText("billed monthly").first()).toBeVisible();
  });

  test("privacy and terms pages load", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByRole("heading", { name: "Privacy" })).toBeVisible();
    await page.goto("/terms");
    await expect(page.getByRole("heading", { name: "Terms" })).toBeVisible();
  });

  test("no horizontal overflow at 360px", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("home has no axe violations", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test("404 page has no axe violations", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");
    await expect(page.getByRole("heading", { name: "Lost your ghuri?" })).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
