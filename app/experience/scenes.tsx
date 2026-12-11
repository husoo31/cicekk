"use client"
import { useEffect, useRef, useState } from "react"
import { Celebration, Flourish, Moon } from "./art"

export function Opening({ lines }: { lines: string[] }) {
  return (
    <>
      <div className="opening-art" data-scene-art>
        <Moon />
      </div>
      <div className="opening-copy">
        <p className="date" data-reveal>
          {lines[0]}
        </p>
        <p className="opening-lead" data-reveal>
          {lines[1]}
          <br />
          {lines[2]}
        </p>
        <h1 className="display opening-title" data-reveal>
          {lines[3]}
        </h1>
        <p className="support" data-reveal>
          {lines[4]}
        </p>
      </div>
    </>
  )
}

export function Transition({ lines }: { lines: string[] }) {
  return (
    <div className="verse">
      <div className="verse-light" aria-hidden="true" />
      <Flourish />
      <h1 className="display" data-reveal>
        {lines[0]}
      </h1>
      {lines.slice(1).map((line, i) => (
        <p key={i} data-reveal>
          {line}
        </p>
      ))}
      <Flourish />
    </div>
  )
}

function Photo({ index, caption }: { index: number; caption: string }) {
  const [missing, setMissing] = useState(false)
  return (
    <figure className="album-sheet">
      <div className="album-window">
        {missing ? (
          <p className="album-empty">Fotoğraf bulunamadı.</p>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element -- özel görseller doğrudan korumalı endpoint'te */
          <img
            src={`/api/photos/${index}`}
            alt={caption || `Fotoğraf ${index + 1}`}
            onError={() => setMissing(true)}
          />
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export function Gallery({ photos }: { photos: string[] }) {
  const [index, setIndex] = useState(0)
  return (
    <div className="gallery">
      <h1 className="display" data-reveal>
        Fotoğraflar
      </h1>
      <div className="album" data-scene-art>
        {photos.length ? (
          <Photo key={index} index={index} caption={photos[index]} />
        ) : (
          <figure className="album-sheet">
            <div className="album-window album-window--empty">
              <p className="album-empty">Fotoğraf bulunamadı.</p>
            </div>
          </figure>
        )}
      </div>
      {photos.length > 1 && (
        <div className="album-controls" aria-label="Galeri kontrolleri">
          <button
            className="icon-button"
            aria-label="Önceki fotoğraf"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            ←
          </button>
          <output aria-live="polite">
            {String(index + 1).padStart(2, "0")} <span>/</span>{" "}
            {String(photos.length).padStart(2, "0")}
          </output>
          <button
            className="icon-button"
            aria-label="Sonraki fotoğraf"
            disabled={index === photos.length - 1}
            onClick={() => setIndex((i) => Math.min(photos.length - 1, i + 1))}
          >
            →
          </button>
        </div>
      )}
    </div>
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
    <>
      <div
        className={`cake-atmosphere${lit ? "" : " cake-atmosphere--dim"}`}
        aria-hidden="true"
      />
      <div className="cake-copy">
        <h1 className="display" data-reveal>
          {lines[0]}
        </h1>
        <p className="support" data-reveal>
          {lines[1]}
        </p>
      </div>
      <div
        className={`cake-portrait${lit ? "" : " cake-portrait--dim"}`}
        data-scene-art
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- yerel ve optimize edilmiş WebP */}
        <img src="/art/cake.webp" alt="" width={900} height={1125} />
        <div className="cake-light" aria-hidden="true" />
        {["left", "center", "right"].map((position) => (
          <i
            key={position}
            aria-hidden="true"
            className={`candle candle--${position} ${lit ? "candle--lit" : "candle--smoke"}`}
          />
        ))}
        {!lit && <Celebration />}
      </div>
      {lit ? (
        <button className="action action--primary" onClick={blow}>
          Mumları söndür <span aria-hidden="true">✧</span>
        </button>
      ) : (
        <p className="wish" role="status">
          {lines.slice(2).join(" ")}
        </p>
      )}
    </>
  )
}

function Letter() {
  const [body, setBody] = useState<string>()
  const paper = useRef<HTMLElement>(null)
  useEffect(() => {
    paper.current?.focus({ preventScroll: true })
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
    <article
      className="letter-paper"
      aria-label="Mektup"
      tabIndex={-1}
      ref={paper}
    >
      <Flourish />
      <div className="letter-body">
        {body === undefined
          ? "Mektup yükleniyor…"
          : body || "Mektup bulunamadı."}
      </div>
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
    <div className="letter-scene">
      <h1 className="display" data-reveal>
        {lines[0]}
      </h1>
      <p className="support" data-reveal>
        {lines[1]}
      </p>
      <div className={`letter-delivery${open ? " letter-delivery--open" : ""}`}>
        <div
          className={`envelope${open ? " envelope--open" : ""}`}
          data-scene-art
          aria-hidden="true"
        >
          <div className="envelope__insert" />
          <div className="envelope__front" />
          <div className="envelope__flap">
            <div className="seal">☾</div>
          </div>
        </div>
        {open && <Letter />}
      </div>
      {!open && (
        <button className="action action--primary" onClick={onOpen}>
          Zarfı aç <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  )
}

export function Finale({ lines }: { lines: string[] }) {
  return (
    <div className="finale">
      <Celebration final />
      <div data-scene-art>
        <Moon small />
      </div>
      <h1 className="display" data-reveal>
        {lines[0]}
      </h1>
      {lines.slice(1, -1).map((line, i) => (
        <p key={i} className="final-line" data-reveal>
          {line}
        </p>
      ))}
      {lines.length > 1 && <p className="handwriting">{lines.at(-1)}</p>}
      <Flourish />
    </div>
  )
}
