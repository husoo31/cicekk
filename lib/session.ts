import { createHmac, randomBytes, timingSafeEqual } from "node:crypto"
import type { access } from "./time"

const cookieName = "hilalimm_access"
const processKey = randomBytes(32)
const attemptWindow = 60_000
const attemptLimit = 20
let failures = 0
let retryAt = 0

type Clock = ReturnType<typeof access>

export function birthdayPin() {
  const pin = process.env.BIRTHDAY_PIN
  if (!pin) return undefined
  if (!/^\d{4}$/.test(pin)) throw Error("BIRTHDAY_PIN dört rakam olmalı")
  return pin
}

function equal(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  return a.length === b.length && timingSafeEqual(a, b)
}

function signature(pin: string, { unlock, lock }: Clock) {
  const key = process.env.BIRTHDAY_SESSION_SECRET || processKey
  return createHmac("sha256", key)
    .update(`hilalimm:v1:${unlock}:${lock}:${pin}`)
    .digest("base64url")
}

export function hasSession(req: Request, clock: Clock) {
  if (clock.state !== "ACTIVE") return false
  const pin = birthdayPin()
  if (!pin) return true
  const token = req.headers
    .get("cookie")
    ?.split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(cookieName + "="))
    ?.slice(cookieName.length + 1)
  return token !== undefined && equal(token, signature(pin, clock))
}

export function checkPin(input: unknown, pin: string) {
  const now = performance.now()
  if (now >= retryAt) {
    failures = 0
    retryAt = now + attemptWindow
  }
  if (failures >= attemptLimit) return 429
  if (typeof input === "string" && /^\d{4}$/.test(input) && equal(input, pin))
    return 204
  failures++
  return 401
}

export function sessionCookie(pin: string, clock: Clock) {
  const maxAge = Math.ceil((clock.lock - clock.now) / 1000)
  const secure = (process.env.APP_URL ?? "https://hilalimm.dynvel.com").startsWith("https:")
  return [
    cookieName + "=" + signature(pin, clock),
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${maxAge}`,
    ...(secure ? ["Secure"] : []),
  ].join("; ")
}
