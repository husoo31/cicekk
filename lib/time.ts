function timestamp(value: string) {
  const calendar = value.slice(0, 10)
  const midnight = new Date(calendar + "T00:00:00Z")
  if (
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/.test(value) ||
    !Number.isFinite(Date.parse(value)) ||
    midnight.toISOString().slice(0, 10) !== calendar
  )
    throw Error("Geçersiz zaman")
  return Date.parse(value)
}
export function access(now = Date.now()) {
  const unlock = timestamp(
    process.env.BIRTHDAY_UNLOCK_AT ?? "2026-12-12T00:00:00+03:00",
  )
  const lock = timestamp(
    process.env.BIRTHDAY_LOCK_AT ?? "2026-12-13T00:00:00+03:00",
  )
  if (lock - unlock !== 86400000) throw Error("Erişim süresi 24 saat olmalı")
  return {
    now,
    unlock,
    lock,
    state:
      now < unlock
        ? ("COUNTDOWN" as const)
        : now < lock
          ? ("ACTIVE" as const)
          : ("LOCKED" as const),
  }
}
