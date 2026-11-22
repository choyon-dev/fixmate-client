import { expect, test, type Page } from "@playwright/test";

const accounts = {
  admin: {
    email: process.env.SMOKE_ADMIN_EMAIL || "admin@fixmate.io",
    password: process.env.SMOKE_ADMIN_PASSWORD || "Admin@123456",
    home: "/dashboard/admin",
    pages: ["/dashboard/admin", "/dashboard/admin/users", "/dashboard/admin/services", "/dashboard/admin/bookings", "/dashboard/admin/transactions", "/dashboard/profile"],
  },
  technician: {
    email: process.env.SMOKE_TECH_EMAIL || "tech.rahim@fixmate.io",
    password: process.env.SMOKE_TECH_PASSWORD || "Tech@123456",
    home: "/dashboard/technician",
    pages: ["/dashboard/technician", "/dashboard/technician/requests", "/dashboard/technician/services", "/dashboard/technician/add-service", "/dashboard/profile"],
  },
  customer: {
    email: process.env.SMOKE_CUSTOMER_EMAIL || "customer@fixmate.io",
    password: process.env.SMOKE_CUSTOMER_PASSWORD || "Cust@123456",
    home: "/dashboard/customer",
    pages: ["/dashboard/customer", "/dashboard/customer/bookings", "/dashboard/customer/payments", "/dashboard/profile"],
  },
};

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function signIn(page: Page, email: string, password: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL(/\/dashboard\//);
}

test.describe("public pages", () => {
  test("home, services list, filters and details work", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(page.locator("main h1")).toBeVisible();

    await page.goto("/services");
    const cards = page.locator('ul[aria-label="Services"] > li');
    await expect(cards.first()).toBeVisible();

    const firstCategory = page.locator('aside[aria-label="Filters"] input[name="filter-category"]').nth(1);
    const categoryValue = await firstCategory.inputValue();
    await firstCategory.locator("xpath=ancestor::label").click();
    await page.waitForURL((url) => url.searchParams.get("category") === categoryValue);
    await expect(cards.first()).toBeVisible();

    await cards.first().getByRole("link", { name: /View details/ }).click();
    await page.waitForURL(/\/services\/[^/?]+$/);
    await expect(page.locator("h1")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("missing services return a real 404", async ({ request }) => {
    expect((await request.get("/services/this-service-does-not-exist")).status()).toBe(404);
    expect((await request.get("/services/000000000000000000000000")).status()).toBe(404);
  });

  test("dashboards redirect signed out visitors to sign in", async ({ page }) => {
    await page.goto("/dashboard/customer");
    await expect(page).toHaveURL(/\/sign-in\?redirect=%2Fdashboard%2Fcustomer/);
  });
});

for (const [role, account] of Object.entries(accounts)) {
  test(`${role} can open every dashboard page with a cookie only session`, async ({ page, context }) => {
    const errors = collectErrors(page);
    await signIn(page, account.email, account.password);
    await expect(page).toHaveURL(new RegExp(account.home));

    const cookie = (await context.cookies()).find((item) => item.name === "token");
    expect(cookie?.httpOnly).toBe(true);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((key) => key.includes("token")))).toEqual([]);

    for (const path of account.pages) {
      await page.goto(path);
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.locator("main .skeleton-shimmer")).toHaveCount(0, { timeout: 15_000 });
    }

    expect(errors).toEqual([]);
  });
}

test("roles cannot open other role dashboards", async ({ page }) => {
  await signIn(page, accounts.customer.email, accounts.customer.password);
  await page.goto("/dashboard/admin");
  await expect(page).toHaveURL(/\/dashboard\/customer/);
  await page.goto("/dashboard/technician");
  await expect(page).toHaveURL(/\/dashboard\/customer/);
});

test("signing out ends the session", async ({ page, context }) => {
  await signIn(page, accounts.customer.email, accounts.customer.password);
  await page.goto("/dashboard/profile");
  await page.getByRole("button", { name: /sign out/i }).last().click();
  await page.waitForURL(/\/sign-in/);
  expect((await context.cookies()).find((item) => item.name === "token")).toBeUndefined();
  await page.goto("/dashboard/customer");
  await expect(page).toHaveURL(/\/sign-in/);
});
