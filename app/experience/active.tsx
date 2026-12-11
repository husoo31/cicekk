"use client"
import { memo, useEffect, useState } from "react"
import { useScenes } from "./use-scenes"
import { useMusic } from "./use-music"
import { Cake, Envelope, Finale, Gallery, Opening, Transition } from "./scenes"
import { SceneFrame } from "./motion"

type Scripts = Record<
  "opening" | "transition" | "cake" | "envelope" | "final",
  string[]
> & { photos: string[] }

export const Active = memo(function Active() {
  const [scripts, setScripts] = useState<Scripts>()
  const [attempt, retry] = useState(0)
  const [failed, setFailed] = useState(false)
  const flow = useScenes()
  const { scene } = flow
  const { start, attach, onError, missing, toggle, muted } = useMusic(
    scene === "envelope" && flow.open,
  )
  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/scenes", { cache: "no-store", signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error()
        return response.json()
      })
      .then(setScripts)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => controller.abort()
  }, [attempt])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [scene])
  return (
    <div className="experience" onClickCapture={start}>
      <audio ref={attach} preload="none" loop onError={onError} />
      {!missing && scripts && (
        <button
          className="sound"
          onClick={toggle}
          aria-label={muted ? "Sesi aç" : "Sesi kapat"}
          title={muted ? "Sesi aç" : "Sesi kapat"}
        >
          <span
            className={`equalizer${muted ? " equalizer--muted" : ""}`}
            aria-hidden="true"
          >
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>{muted ? "Ses kapalı" : "Ses açık"}</span>
        </button>
      )}
      {!scripts ? (
        <div className="stage stage--loading">
          {failed ? (
            <button
              className="action"
              onClick={() => {
                setFailed(false)
                retry(attempt + 1)
              }}
            >
              Yeniden dene
            </button>
          ) : (
            <p role="status">Yükleniyor…</p>
          )}
        </div>
      ) : (
        <SceneFrame
          key={scene}
          scene={scene}
          actions={
            scene === "final"
              ? [
                  {
                    label: "Baştan başla",
                    symbol: "↻",
                    activate: flow.restart,
                  },
                  { label: "Mektuba dön", symbol: "→", activate: flow.revisit },
                ]
              : (scene !== "cake" || !flow.lit) &&
                  (scene !== "envelope" || flow.open)
                ? [
                    {
                      label: scene === "envelope" ? "Finale geç" : "Devam et",
                      symbol: "→",
                      activate: () => flow.advance(scene),
                    },
                  ]
                : []
          }
        >
          {scene === "opening" && <Opening lines={scripts.opening} />}
          {scene === "transition" && <Transition lines={scripts.transition} />}
          {scene === "gallery" && <Gallery photos={scripts.photos} />}
          {scene === "cake" && (
            <Cake lines={scripts.cake} lit={flow.lit} blow={flow.blow} />
          )}
          {scene === "envelope" && (
            <Envelope
              lines={scripts.envelope}
              open={flow.open}
              onOpen={flow.openLetter}
            />
          )}
          {scene === "final" && <Finale lines={scripts.final} />}
        </SceneFrame>
      )}
    </div>
  )
})
