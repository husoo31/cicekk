import { expect, test, type Page } from "@playwright/test"
import { copyFileSync, mkdirSync, renameSync, writeFileSync } from "node:fs"
import path from "node:path"
import { TEST_PIN, unlockWithPin } from "./auth"

const unlock = Date.parse("2026-12-11T21:00:00Z")
const lock = unlock + 86400000
const dir = process.env.HILALIMM_TEST_DIR!
const fixture =
  "TEST MEKTUBU · Örnek dizgi\n\nBu paragraf satır uzunluğunu, Türkçe karakterleri ve kâğıt düzenini doğrulamak için kullanılır.\n\n"
const viewports = [
  [320, 568],
  [360, 800],
  [375, 812],
  [390, 844],
  [393, 852],
  [412, 915],
  [430, 932],
  [480, 960],
  [768, 1024],
  [1440, 900],
]
function clock(now: number) {
  writeFileSync(path.join(dir, "clock.tmp"), JSON.stringify({ now }))
  renameSync(path.join(dir, "clock.tmp"), path.join(dir, "clock.json"))
}
function content() {
  mkdirSync(path.join(dir, "photos"), { recursive: true })
  const files = ["portrait.webp", "landscape.webp", "square.webp"]
  for (const file of files)
    copyFileSync(
      path.join("tests/fixtures", file),
      path.join(dir, "photos", file),
    )
  writeFileSync(
    path.join(dir, "config.json"),
    JSON.stringify({
      photos: files.map((file, i) => ({
        file,
        caption: `Tasarım testi · Yer tutucu ${i + 1}`,
      })),
      letter: "design-test.txt",
      music: "design-test-missing.mp3",
    }),
  )
  writeFileSync(path.join(dir, "design-test.txt"), fixture.repeat(8))
}
async function forward(page: Page) {
  const current = await page.locator("[data-scene]").getAttribute("data-scene")
  await page.getByRole("button", { name: "Devam et", exact: true }).click()
  await expect(page.locator(`[data-scene="${current}"]`)).toHaveCount(0)
}
async function verifyClock(page: Page, now: number) {
  clock(now)
  await page.evaluate(() => window.dispatchEvent(new Event("online")))
}

test.beforeEach(() => {
  content()
  clock(unlock)
})

const capture = process.env.HILALIMM_CAPTURE
for (const [width, height] of viewports) {
  if (
    process.env.HILALIMM_VISUAL_SAMPLE === "1" &&
    width !== 390 &&
    width !== 1440
  )
    continue
  test(`Sekiz sahne · ${width}×${height}`, async ({ page }, info) => {
    test.setTimeout(60000)
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: "reduce" })
    async function scene(name: string, locator: string) {
      await expect(page.locator(locator)).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width)
      const buttonSizes = await page
        .getByRole("button")
        .evaluateAll((buttons) =>
          buttons
            .filter(
              (button) =>
                button.isConnected && button.getClientRects().length > 0,
            )
            .map((button) => {
              const { width, height } = button.getBoundingClientRect()
              return [width, height]
            }),
        )
      for (const [buttonWidth, buttonHeight] of buttonSizes) {
        expect(buttonWidth).toBeGreaterThanOrEqual(44)
        expect(buttonHeight).toBeGreaterThanOrEqual(44)
      }
      if (capture) {
        const folder = path.join(
          capture,
          info.project.name,
          `${width}x${height}`,
        )
        mkdirSync(folder, { recursive: true })
        await page.screenshot({
          path: path.join(folder, name + ".png"),
          caret: "hide",
        })
      }
    }
    clock(unlock - 9 * 3600000 - 46000)
    await page.goto("/")
    await scene("0-countdown", '[data-state="COUNTDOWN"]')
    await verifyClock(page, unlock)
    await scene("pin", '[data-state="PIN"]')
    await page.locator("#birthday-pin").fill(TEST_PIN)
    await page.getByRole("button", { name: "Sürprizi aç" }).click()
    await scene("1-opening", '[data-scene="opening"]')
    await forward(page)
    await scene("2-message", '[data-scene="transition"]')
    await forward(page)
    const first = page.getByRole("img", {
      name: "Tasarım testi · Yer tutucu 1",
    })
    await expect
      .poll(() => first.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBe(520)
    expect(await first.evaluate((el) => getComputedStyle(el).objectFit)).toBe(
      "contain",
    )
    await scene("3-gallery", '[data-scene="gallery"]')
    const next = page.getByRole("button", { name: "Sonraki fotoğraf" })
    await next.click()
    await expect(
      page.getByRole("img", { name: "Tasarım testi · Yer tutucu 2" }),
    ).toBeVisible()
    await next.click()
    await expect(next).toBeDisabled()
    await page.getByRole("button", { name: "Önceki fotoğraf" }).click()
    await expect(
      page.getByRole("img", { name: "Tasarım testi · Yer tutucu 2" }),
    ).toBeVisible()
    await forward(page)
    await expect
      .poll(() =>
        page
          .locator(".cake-portrait img")
          .evaluate((el: HTMLImageElement) => el.naturalWidth),
      )
      .toBe(900)
    await scene("4-cake", '[data-scene="cake"]')
    await page.getByRole("button", { name: "Mumları söndür" }).click()
    await expect(page.locator(".candle--lit")).toHaveCount(0)
    await expect(
      page.getByText("Umarım tuttuğun bütün dilekler gerçek olur."),
    ).toBeVisible()
    await forward(page)
    await scene("5-envelope", '[data-scene="envelope"]')
    await page.getByRole("button", { name: "Zarfı aç" }).click()
    await expect(page.locator("article")).toContainText("TEST MEKTUBU")
    await scene("5-letter-open", "article")
    await page.getByRole("button", { name: "Finale geç" }).click()
    await expect(page.locator(".handwriting")).toHaveText(
      "Sinirine kurban oluruummmm essegiimmm",
    )
    await scene("6-final", '[data-scene="final"]')
    await verifyClock(page, lock)
    await expect(page.locator('[data-scene="final"]')).toBeVisible()
  })
}

test("Normal hareket, azaltılmış hareket ve yinelenen dokunma", async ({
  page,
}) => {
  await unlockWithPin(page.request)
  await page.goto("/")
  await forward(page)
  await forward(page)
  await forward(page)
  const button = page.getByRole("button", { name: "Mumları söndür" })
  await expect(page.locator(".candle--lit").first()).toHaveCSS(
    "animation-name",
    "flicker",
  )
  await button.evaluate((el) => {
    ;(el as HTMLButtonElement).click()
    ;(el as HTMLButtonElement).click()
  })
  await expect(page.locator(".celebration")).toHaveCount(1)
  await expect(page.locator(".candle--smoke")).toHaveCount(3)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(page.locator(".celebration")).toBeHidden()
  await verifyClock(page, lock)
  await expect(page.locator('[data-scene="cake"]')).toBeVisible()
})
