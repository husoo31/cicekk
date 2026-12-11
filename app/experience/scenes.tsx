"use client"
import { useEffect, useState } from "react"

export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => <p key={i}>{line}</p>)
}
function Photo({ index, caption }: { index: number; caption: string }) {
  const [missing, setMissing] = useState(false)
  if (missing) return null
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element -- özel görseller optimizasyon önbelleğinden geçmez */}
      <img
        src={`/api/photos/${index}`}
        alt={caption || `Fotoğraf ${index + 1}`}
        onError={() => setMissing(true)}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
export function Gallery({ photos }: { photos: string[] }) {
  return (
    <section>
      <h1>Fotoğraflar</h1>
      {photos.length ? (
        photos.map((caption, index) => (
          <Photo key={index} index={index} caption={caption} />
        ))
      ) : (
        <p>Fotoğraf bulunamadı.</p>
      )}
    </section>
  )
}
export function Cake({
  lines,
  lit,
  blow,
}: {
  lines: string[]
  lit: boolean
  blow: () => void
}) {
  return (
    <section>
      <Lines lines={lines.slice(0, 2)} />
      {lit ? (
        <button onClick={blow}>Mumları söndür</button>
      ) : (
        <Lines lines={lines.slice(2)} />
      )}
    </section>
  )
}
function Letter() {
  const [body, setBody] = useState<string>()
  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/letter", { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.text() : ""))
      .then(setBody)
      .catch(() => {
        if (!controller.signal.aborted) setBody("")
      })
    return () => controller.abort()
  }, [])
  return (
    <article className="whitespace-pre-wrap break-words">
      {body ?? "Mektup yükleniyor…"}
      {body === "" && "Mektup bulunamadı."}
    </article>
  )
}
export function Envelope({
  lines,
  open,
  onOpen,
}: {
  lines: string[]
  open: boolean
  onOpen: () => void
}) {
  return (
    <section>
      <Lines lines={lines} />
      {open ? <Letter /> : <button onClick={onOpen}>Zarfı aç</button>}
    </section>
  )
}
