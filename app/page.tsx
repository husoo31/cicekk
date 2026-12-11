"use client"
import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { PinGate } from "./experience/pin-gate"
import { useAccess } from "./experience/use-access"
import { Flourish, Moon, Stars } from "./experience/art"

const Active = dynamic(() =>
  import("./experience/active").then((mod) => mod.Active),
)

export default function Page() {
  const { view, refresh } = useAccess()
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const sync = () => setPaused(document.hidden)
    document.addEventListener("visibilitychange", sync)
    return () => document.removeEventListener("visibilitychange", sync)
  }, [])
  const seconds = view
    ? Math.max(0, Math.ceil((view.unlock - view.now) / 1000))
    : 0
  const time = [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ].map((n) => String(n).padStart(2, "0"))
  return (
    <div className="night" data-paused={paused}>
      <div className="night-frame" aria-hidden="true" />
      <Stars />
      {view?.state === "ACTIVE" ? (
        view.authorized ? <Active /> : <PinGate onUnlock={refresh} />
      ) : view?.state === "COUNTDOWN" ? (
        <section className="stage stage--countdown" data-state="COUNTDOWN">
          <div className="countdown-art">
            <Moon />
          </div>
          <div className="countdown-copy">
            <Flourish />
            <h1 className="display hero-title">{view.lines[0]}</h1>
            <p className="support">{view.lines[1]}</p>
            <div
              className="countdown-clock"
              role="timer"
              aria-label="Kalan süre"
            >
              {time.map((value, i) => (
                <div key={i}>
                  <strong>{value}</strong>
                  <span>{["Saat", "Dakika", "Saniye"][i]}</span>
                </div>
              ))}
            </div>
            <p className="afterthought">{view.lines[2]}</p>
          </div>
        </section>
      ) : view?.state === "LOCKED" ? (
        <section className="stage stage--locked" data-state="LOCKED">
          <Moon small />
          <p className="locked-lead">{view.lines[0]}</p>
          <h1 className="display">{view.lines[1]}</h1>
          <Flourish />
        </section>
      ) : (
        <section className="stage stage--loading">
          <Moon small />
          <p className="support" role="status">
            Sunucu saati doğrulanıyor…
          </p>
        </section>
      )}
    </div>
  )
}
