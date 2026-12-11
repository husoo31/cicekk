import { expect, test, type Page } from "@playwright/test"
import {
  mkdirSync,
  renameSync,
  writeFileSync,
  symlinkSync,
  existsSync,
} from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { access } from "../lib/time"
import { TEST_PIN, unlockWithPin } from "./auth"

const unlock = Date.parse("2026-12-11T21:00:00Z")
const oldLock = unlock + 86400000
const dir = process.env.HILALIMM_TEST_DIR!
const letter = "TEST_FIXTURE_ONLY\n\n" + "Satır\n".repeat(300)
function setClock(now: number, running = false) {
  writeFileSync(
    path.join(dir, "clock.tmp"),
    JSON.stringify({ now, running, started: Date.now() }),
  )
  renameSync(path.join(dir, "clock.tmp"), path.join(dir, "clock.json"))
}
test.beforeEach(() => {
  setClock(unlock + 1000)
  for (const folder of ["music", "photos"])
    mkdirSync(path.join(dir, folder), { recursive: true })
  writeFileSync(
    path.join(dir, "config.json"),
    JSON.stringify({
      photos: [
        { file: "sample.png", caption: "Test örneği" },
        { file: "absent.png", caption: "Eksik" },
        { file: "link.png", caption: "Symlink" },
        { file: "../sample.png", caption: "Geçersiz" },
      ],
    }),
  )
  writeFileSync(path.join(dir, "letter.txt"), letter)
  writeFileSync(
    path.join(dir, "photos/sample.png"),
    Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j1AkAAAAASUVORK5CYII=",
      "base64",
    ),
  )
  const link = path.join(dir, "photos/link.png")
  if (!existsSync(link)) symlinkSync("sample.png", link)
  // Short synthetic mono PCM fixture for browser playback. No personal media.
  const data = Buffer.alloc(16044)
  data.write("RIFF")
  data.writeUInt32LE(data.length - 8, 4)
  data.write("WAVEfmt ", 8)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(8000, 24)
  data.writeUInt32LE(16000, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write("data", 36)
  data.writeUInt32LE(16000, 40)
  writeFileSync(path.join(dir, "music/birthday.mp3"), data)
})
for (const [label, now, state] of [
  ["-24h", unlock - 86400000, "COUNTDOWN"],
  ["-1h", unlock - 3600000, "COUNTDOWN"],
  ["-1m", unlock - 60000, "COUNTDOWN"],
  ["-1s", unlock - 1000, "COUNTDOWN"],
  ["unlock", unlock, "ACTIVE"],
  ["unlock +1s", unlock + 1000, "ACTIVE"],
  ["midpoint", unlock + 43200000, "ACTIVE"],
  ["lock -1h", oldLock - 3600000, "ACTIVE"],
  ["lock -1m", oldLock - 60000, "ACTIVE"],
  ["lock -1s", oldLock - 1000, "ACTIVE"],
  ["old lock", oldLock, "ACTIVE"],
  ["old lock +1s", oldLock + 1000, "ACTIVE"],
  ["old lock +1d", oldLock + 86400000, "ACTIVE"],
] as const)
  test(label, async ({ request }) => {
    setClock(now)
    expect(access(now).state).toBe(state)
    expect((await (await request.get("/api/time")).json()).state).toBe(state)
    const endpoints = ["scenes", "letter", "photos/0", "music"]
    for (const endpoint of endpoints) {
      const response = await request.get("/api/" + endpoint, {
        headers: { Range: "bytes=0-3", Cookie: "hilalimm_access=forged" },
      })
      expect(response.status()).toBe(state === "ACTIVE" ? 401 : 403)
      expect(response.headers()["cache-control"]).toContain("no-store")
    }
    if (state === "ACTIVE") {
      await unlockWithPin(request)
      for (const endpoint of endpoints) {
        const response = await request.get("/api/" + endpoint, {
          headers: endpoint === "music" ? { Range: "bytes=0-3" } : {},
        })
        expect(response.status()).toBe(endpoint === "music" ? 206 : 200)
        expect(response.headers()["cache-control"]).toContain("no-store")
      }
    } else {
      expect(
        (await request.post("/api/unlock", { data: { pin: TEST_PIN } })).status(),
      ).toBe(403)
    }
  })
for (const TZ of ["UTC", "Asia/Dubai", "Europe/Istanbul"])
  test("Sunucu TZ " + TZ, () => {
    const script = `const {access}=require("./lib/time.ts"); console.log(JSON.stringify(access(${unlock})))`
    const result = JSON.parse(
      execFileSync(
        process.execPath,
        ["--experimental-strip-types", "-e", script],
        {
          env: {
            ...process.env,
            TZ,
            BIRTHDAY_UNLOCK_AT: "2026-12-12T00:00:00+03:00",
            BIRTHDAY_LOCK_AT: "2026-12-13T00:00:00+03:00",
          },
        },
      ).toString(),
    )
    expect(result).toEqual({ now: unlock, unlock, state: "ACTIVE" })
  })
test("Range, eksik dosya, yol ve önbellek", async ({ request }) => {
  await unlockWithPin(request)
  const range = await request.get("/api/music", {
    headers: { Range: "bytes=-4" },
  })
  expect(range.status()).toBe(206)
  expect(await range.body()).toHaveLength(4)
  expect(range.headers()["content-range"]).toBe("bytes 16040-16043/16044")
  for (const value of [
    "bytes=999999-",
    "bytes=0-1,4-5",
    "bytes=7-2",
    "bytes=-0",
  ])
    expect(
      (await request.get("/api/music", { headers: { Range: value } })).status(),
    ).toBe(416)
  for (const endpoint of [
    "/api/photos/1",
    "/api/photos/2",
    "/api/photos/3",
    "/content/letter.txt",
    "/content/music/birthday.mp3",
  ])
    expect((await request.get(endpoint)).status()).toBe(404)
  expect(
    (await request.get("/_next/image?url=%2Fapi%2Fphotos%2F0&w=640&q=75")).ok(),
  ).toBe(false)
  const requests: Record<string, string>[] = [
    {},
    { RSC: "1", "Next-Router-Prefetch": "1" },
  ]
  for (const headers of requests) {
    const response = await request.get("/", { headers })
    expect(await response.text()).not.toMatch(
      /TEST_FIXTURE_ONLY|İyi ki yollarımız|\/api\/photos|\/api\/letter/,
    )
    expect(response.headers()["x-robots-tag"]).toContain("noindex")
  }
  const active = await request.get("/api/letter")
  expect(await active.text()).toBe(letter)
  setClock(oldLock)
  expect(
    (
      await request.get("/api/letter", {
        headers: { "If-None-Match": active.headers().etag ?? '"old"' },
      })
    ).status(),
  ).toBe(200)
})
async function advanceScene(page: Page) {
  const current = await page.locator("[data-scene]").getAttribute("data-scene")
  await page.getByRole("button", { name: "Devam et" }).click()
  await expect(page.locator(`[data-scene="${current}"]`)).toHaveCount(0)
}
async function toLetter(page: Page) {
  await unlockWithPin(page.request)
  await page.goto("/")
  for (let i = 0; i < 3; i++) await advanceScene(page)
  await page.getByRole("button", { name: "Mumları söndür" }).click()
  await page.getByRole("button", { name: "Devam et" }).click()
  await page.getByRole("button", { name: "Zarfı aç" }).click()
}
test("Sahne akışı, uzun mektup, mobil ve yeniden başlatma", async ({
  page,
}) => {
  await toLetter(page)
  await expect(page.locator("article")).toContainText("TEST_FIXTURE_ONLY")
  for (const width of [320, 375, 480, 650]) {
    await page.setViewportSize({ width, height: width === 650 ? 320 : 650 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width)
  }
  const final = page.getByRole("button", { name: "Finale geç" })
  expect((await final.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  await final.click()
  await page.getByRole("button", { name: "Mektuba dön" }).click()
  await page.getByRole("button", { name: "Zarfı aç" }).click()
  await final.click()
  await page.getByRole("button", { name: "Baştan başla" }).click()
  await expect(page.locator('[data-scene="opening"]')).toBeVisible()
  for (let i = 0; i < 3; i++) await advanceScene(page)
  await expect(
    page.getByRole("button", { name: "Mumları söndür" }),
  ).toBeVisible()
  await page.reload()
  await expect(page.locator('[data-scene="opening"]')).toBeVisible()
})
test("Yenilemesiz açılış, iki sekme, istemci saati ve görünürlük", async ({
  page,
  context,
  browser,
}) => {
  setClock(unlock - 1000)
  await page.clock.setFixedTime(new Date("2040-01-01"))
  const other = await context.newPage()
  await Promise.all([page.goto("/"), other.goto("/")])
  await expect(page.locator('[data-state="COUNTDOWN"]')).toBeVisible()
  await expect(other.locator('[data-state="COUNTDOWN"]')).toBeVisible()
  await page.clock.setFixedTime(new Date("2000-01-01"))
  setClock(unlock)
  await expect(page.locator('[data-state="PIN"]')).toBeVisible()
  await expect(other.locator('[data-state="PIN"]')).toBeVisible()
  const pin = page.locator("#birthday-pin")
  const submit = page.getByRole("button", { name: "Sürprizi aç" })
  await pin.fill("9999")
  await submit.click()
  await expect(page.getByText("Şifreyi kontrol edip tekrar dene.")).toBeVisible()
  await pin.fill(TEST_PIN)
  await submit.click()
  await expect(page.locator('[data-scene="opening"]')).toBeVisible()
  await other.evaluate(() => document.dispatchEvent(new Event("visibilitychange")))
  await expect(other.locator('[data-scene="opening"]')).toBeVisible()
  const istanbul = await browser.newPage({ timezoneId: "Europe/Istanbul" })
  await istanbul.goto("/")
  await expect(istanbul.locator('[data-state="PIN"]')).toBeVisible()
  await istanbul.close()
  setClock(oldLock)
  await Promise.all(
    [page, other].map((tab) =>
      tab.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))),
    ),
  )
  await expect(page.locator('[data-scene="opening"]')).toBeVisible()
  await expect(other.locator('[data-scene="opening"]')).toBeVisible()
  await page.reload()
  await expect(page.locator('[data-scene="opening"]')).toBeVisible()
})
test("Eski kapanış anında çevrimdışı mektup ve müzik açık kalır", async ({ page, context }) => {
  await toLetter(page)
  await expect(page.locator("article")).toContainText("TEST_FIXTURE_ONLY")
  const audio = await page.locator("audio").elementHandle()
  await expect
    .poll(() => audio!.evaluate((el) => (el as HTMLAudioElement).paused))
    .toBe(false)
  await expect
    .poll(() => audio!.evaluate((el) => (el as HTMLAudioElement).volume))
    .toBe(0.25)
  setClock(oldLock - 3000, true)
  const checked = page.waitForResponse("**/api/time")
  await page.evaluate(() => window.dispatchEvent(new Event("online")))
  await checked
  await context.setOffline(true)
  setClock(oldLock + 1000)
  await expect(page.locator("article")).toContainText("TEST_FIXTURE_ONLY")
  expect(await audio!.evaluate((el) => (el as HTMLAudioElement).paused)).toBe(
    false,
  )
  const reconnect = page.waitForResponse("**/api/time")
  await context.setOffline(false)
  await page.evaluate(() => window.dispatchEvent(new Event("online")))
  expect(await (await reconnect).json()).toMatchObject({
    state: "ACTIVE",
    authorized: true,
  })
})
test("Eksik içerikle final eski kapanıştan sonra kullanılabilir", async ({ page }) => {
  writeFileSync(
    path.join(dir, "config.json"),
    '{"letter":"missing.txt","music":"missing.mp3"}',
  )
  await toLetter(page)
  await expect(page.getByText("Mektup bulunamadı.")).toBeVisible()
  await page.getByRole("button", { name: "Finale geç" }).click()
  await expect(page.getByRole("button", { name: "Baştan başla" })).toBeVisible()
  setClock(oldLock)
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  )
  await expect(page.locator('[data-scene="final"]')).toBeVisible()
  await page.getByRole("button", { name: "Baştan başla" }).click()
  await expect(page.locator('[data-scene="opening"]')).toBeVisible()
})
