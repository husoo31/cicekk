"use client"
import { useEffect, useRef, useState } from "react"
import type { access } from "../../lib/time"

type Snapshot = ReturnType<typeof access> & {
  authorized: boolean
  lines: string[]
  lockedLines: string[]
}
export function useAccess() {
  const [view, set] = useState<Snapshot>()
  const refresh = useRef<() => void>(undefined)
  useEffect(() => {
    let disposed = false
    let request: AbortController | undefined
    let sample: Snapshot | undefined
    let received = 0
    let pending = false
    let refreshQueued = false
    let nextSync = 0
    function tick() {
      const mono = performance.now()
      if (sample) {
        const now = sample.now + mono - received
        const expired = now >= sample.lock
        set({
          ...sample,
          now,
          state: expired ? "LOCKED" : sample.state,
          lines: expired ? sample.lockedLines : sample.lines,
        })
      }
      if (mono >= nextSync) void sync()
    }
    async function sync() {
      if (pending || disposed) return
      pending = true
      nextSync = Infinity
      request = new AbortController()
      const timeout = setTimeout(() => request?.abort(), 4000)
      try {
        const started = performance.now()
        const response = await fetch("/api/time", {
          cache: "no-store",
          signal: request.signal,
        })
        if (!response.ok) throw Error()
        const snapshot: Snapshot = await response.json()
        received = performance.now()
        sample = { ...snapshot, now: snapshot.now + (received - started) / 2 }
        const edge =
          snapshot.state === "COUNTDOWN" ? snapshot.unlock : snapshot.lock
        nextSync =
          received +
          (snapshot.state === "LOCKED"
            ? 15000
            : Math.min(15000, Math.max(200, edge - sample.now)))
      } catch {
        nextSync = performance.now() + 2000
      } finally {
        clearTimeout(timeout)
        pending = false
        if (refreshQueued) {
          refreshQueued = false
          nextSync = 0
        }
        if (!disposed) tick()
      }
    }
    function wake() {
      tick()
      void sync()
    }
    refresh.current = () => {
      if (pending) refreshQueued = true
      else void sync()
    }
    void sync()
    const timer = setInterval(tick, 200)
    document.addEventListener("visibilitychange", wake)
    window.addEventListener("online", wake)
    window.addEventListener("pageshow", wake)
    return () => {
      disposed = true
      refresh.current = undefined
      request?.abort()
      clearInterval(timer)
      document.removeEventListener("visibilitychange", wake)
      window.removeEventListener("online", wake)
      window.removeEventListener("pageshow", wake)
    }
  }, [])
  return { view, refresh: () => refresh.current?.() }
}
