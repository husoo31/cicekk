import { defineConfig } from "@playwright/test"
import { mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { TEST_PIN } from "./tests/auth"

const dir =
  process.env.HILALIMM_TEST_DIR ??
  mkdtempSync(path.join(tmpdir(), "hilalimm-test-"))
process.env.HILALIMM_TEST_DIR = dir
export default defineConfig({
  testDir: "tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3417",
    viewport: { width: 320, height: 650 },
    hasTouch: true,
    timezoneId: "America/Los_Angeles",
  },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        launchOptions: {
          executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
        },
      },
    },
    ...(process.env.HILALIMM_WEBKIT === "1"
      ? [{ name: "webkit", use: { browserName: "webkit" as const } }]
      : []),
  ],
  webServer: {
    command: "next start -H 127.0.0.1 -p 3417",
    url: "http://127.0.0.1:3417/api/health",
    env: {
      HILALIMM_TEST_DIR: dir,
      CONTENT_DIR: dir,
      TZ: "UTC",
      APP_URL: "http://127.0.0.1:3417",
      BIRTHDAY_PIN: TEST_PIN,
      BIRTHDAY_UNLOCK_AT: "2026-12-12T00:00:00+03:00",
      // An existing Coolify stopping date must have no effect.
      BIRTHDAY_LOCK_AT: "2026-12-13T00:00:00+03:00",
      NODE_OPTIONS: `--require=${path.resolve("tests/clock.cjs")}`,
    },
  },
})
