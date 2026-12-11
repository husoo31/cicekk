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
    if (audio.current) audio.current.volume = quiet ? 0.25 : 1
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
