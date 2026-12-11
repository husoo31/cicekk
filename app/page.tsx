"use client"
import { useAccess } from "./experience/use-access"
import { Active } from "./experience/active"
import { Lines } from "./experience/scenes"

export default function Page() {
  const view = useAccess()
  if (!view) return <p role="status">Sunucu saati doğrulanıyor…</p>
  if (view.state === "ACTIVE") return <Active />
  const seconds = Math.max(0, Math.ceil((view.unlock - view.now) / 1000))
  const display = [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(":")
  return (
    <section data-state={view.state}>
      <Lines lines={view.lines} />
      {view.state === "COUNTDOWN" && <p aria-label="Kalan süre">{display}</p>}
    </section>
  )
}
