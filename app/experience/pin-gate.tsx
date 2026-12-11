"use client"

import { useRef, useState, type FormEvent } from "react"
import { Flourish, Moon } from "./art"

export function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const input = useRef<HTMLInputElement>(null)
  const submitting = useRef(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const field = input.current
    if (submitting.current || !field) return
    submitting.current = true
    setPending(true)
    setError("")
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: field.value }),
        signal: AbortSignal.timeout(8000),
      })
      if (response.ok) {
        field.value = ""
        onUnlock()
      } else if (response.status === 401) {
        setError("Şifreyi kontrol edip tekrar dene.")
        field.select()
      } else if (response.status === 429) {
        setError("Çok fazla deneme yapıldı. Bir dakika sonra tekrar dene.")
      } else if (response.status === 403) {
        onUnlock()
      } else {
        setError("Şu anda açılamadı. Tekrar dene.")
      }
    } catch {
      setError("Bağlantını kontrol edip tekrar dene.")
    } finally {
      setPending(false)
      submitting.current = false
    }
  }

  return (
    <section className="stage stage--pin" data-state="PIN" aria-labelledby="pin-title">
      <Moon small />
      <Flourish />
      <h1 className="display hero-title" id="pin-title">Hilalimm</h1>
      <form className="pin-form" onSubmit={submit}>
        <label className="support" htmlFor="birthday-pin">
          Sürprizi açmak için şifreyi gir.
        </label>
        <input
          ref={input}
          id="birthday-pin"
          className="pin-input"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          required
          minLength={4}
          maxLength={4}
          pattern="[0-9]{4}"
          title="Dört rakam gir"
          aria-invalid={error ? true : undefined}
          aria-describedby="pin-error"
        />
        <button className="action action--primary" type="submit" disabled={pending}>
          {pending ? "Açılıyor…" : "Sürprizi aç"}
        </button>
        <p className="pin-error" id="pin-error" role="status">{error}</p>
      </form>
    </section>
  )
}
