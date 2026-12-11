"use client"
import { useRef, type MouseEvent, type ReactNode } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import type { Scene } from "./use-scenes"

gsap.registerPlugin(useGSAP)

type Action = { label: string; symbol: string; activate: () => void }

export function SceneFrame({
  scene,
  children,
  actions,
}: {
  scene: Scene
  children: ReactNode
  actions: Action[]
}) {
  const scope = useRef<HTMLElement>(null)
  const leaving = useRef(false)
  const { contextSafe } = useGSAP(
    () => {
      const root = scope.current
      if (!root) return
      root.focus({ preventScroll: true })
      const media = gsap.matchMedia()
      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (matchMedia("(update: slow)").matches) return
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } })
        const art = root.querySelectorAll("[data-scene-art]")
        const lines = root.querySelectorAll("[data-reveal]")
        if (art.length)
          timeline.from(art, { opacity: 0, scale: 0.98, duration: 0.55 }, 0)
        if (lines.length)
          timeline.from(
            lines,
            { opacity: 0, y: 12, duration: 0.38, stagger: 0.065 },
            0.04,
          )
        function pauseOffscreen() {
          timeline.paused(document.hidden)
        }
        pauseOffscreen()
        document.addEventListener("visibilitychange", pauseOffscreen)
        return () =>
          document.removeEventListener("visibilitychange", pauseOffscreen)
      })
      return () => media.revert()
    },
    { scope },
  )
  function leave(event: MouseEvent<HTMLButtonElement>, advance: () => void) {
    if (leaving.current) return
    leaving.current = true
    const calm = matchMedia(
      "(prefers-reduced-motion: reduce), (update: slow)",
    ).matches
    const art = scope.current?.querySelectorAll(
      "[data-scene-art], [data-reveal]",
    )
    if (!event.detail || calm || document.hidden || !art?.length) {
      advance()
      return
    }
    contextSafe(() =>
      gsap.to(art, {
        opacity: 0.28,
        y: -4,
        duration: 0.12,
        ease: "power2.out",
        overwrite: "auto",
        onComplete: advance,
      }),
    )()
  }
  return (
    <section
      className={`stage stage--${scene}`}
      data-scene={scene}
      tabIndex={-1}
      ref={scope}
    >
      {children}
      {actions.length > 0 && (
        <div className="stage-actions">
          {actions.map(({ label, symbol, activate }, index) => (
            <button
              key={label}
              className={index === 0 ? "action action--primary" : "action"}
              onClick={(event) => leave(event, activate)}
            >
              {label} <span aria-hidden="true">{symbol}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
