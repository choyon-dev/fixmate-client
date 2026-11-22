import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: process.env.SMOKE_BASE_URL || "http://localhost:3000",
    channel: process.env.SMOKE_BROWSER_CHANNEL || "chrome",
    trace: "retain-on-failure",
  },
});
