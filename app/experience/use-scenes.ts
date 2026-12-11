"use client"
import { useState } from "react"

export type Scene =
  "opening" | "transition" | "gallery" | "cake" | "envelope" | "final"
const next = {
  opening: "transition",
  transition: "gallery",
  gallery: "cake",
  cake: "envelope",
  envelope: "final",
} as const
export function useScenes() {
  const [scene, set] = useState<Scene>("opening")
  const [lit, setLit] = useState(true)
  const [open, setOpen] = useState(false)
  function advance(from: keyof typeof next) {
    set((current) => (current === from ? next[from] : current))
  }
  function restart() {
    setLit(true)
    setOpen(false)
    set("opening")
  }
  function revisit() {
    setOpen(false)
    set((current) => (current === "final" ? "envelope" : current))
  }
  return {
    scene,
    advance,
    restart,
    revisit,
    lit,
    blow: () => setLit(false),
    open,
    openLetter: () => setOpen(true),
  }
}
