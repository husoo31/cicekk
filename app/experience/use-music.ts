"use client"
import { useCallback, useEffect, useRef, useState } from "react"

export function useMusic(quiet: boolean) {
  const audio = useRef<HTMLAudioElement>(null)
  const attach = useCallback((element: HTMLAudioElement | null) => {
    audio.current = element
  }, [])
  const [muted, setMuted] = useState(false)
  const [missing, setMissing] = useState(false)
  useEffect(() => {
    const element = audio.current
    return () => {
      if (element) {
        element.pause()
        element.removeAttribute("src")
        element.load()
      }
    }
  }, [])
  useEffect(() => {
    const element = audio.current
    if (!element) return
    const target = quiet ? 0.25 : 1
    const origin = element.volume
    if (origin === target) return
    if (
      element.paused ||
      document.hidden ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      element.volume = target
      return
    }
    const start = performance.now()
    let frame = 0
    function fade(now: number) {
      const progress = document.hidden
        ? 1
        : Math.max(0, Math.min(1, (now - start) / 200))
      const volume = origin + (target - origin) * (1 - (1 - progress) ** 2)
      element!.volume = progress === 1 ? target : volume
      if (progress < 1) frame = requestAnimationFrame(fade)
    }
    frame = requestAnimationFrame(fade)
    return () => cancelAnimationFrame(frame)
  }, [quiet])
  function start() {
    const element = audio.current
    if (!element || missing) return
    if (!element.getAttribute("src")) element.src = "/api/music"
    if (element.paused) void element.play().catch(() => {})
  }
  function toggle() {
    if (!audio.current) return
    audio.current.muted = !audio.current.muted
    setMuted(audio.current.muted)
    start()
  }
  return {
    attach,
    muted,
    missing,
    toggle,
    start,
    onError: () => setMissing(true),
  }
}
