"use client"
import { useEffect, useState } from "react"
import { useScenes } from "./use-scenes"
import { useMusic } from "./use-music"
import { Cake, Envelope, Gallery, Lines } from "./scenes"

type Scripts = Record<
  "opening" | "transition" | "cake" | "envelope" | "final",
  string[]
> & { photos: string[] }
export function Active() {
  const [scripts, setScripts] = useState<Scripts>()
  const [attempt, retry] = useState(0)
  const [failed, setFailed] = useState(false)
  const flow = useScenes()
  const music = useMusic(flow.scene === "envelope")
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
  const { scene } = flow
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [scene])
  return (
    <div onClickCapture={music.start}>
      <audio ref={music.attach} preload="none" loop onError={music.onError} />
      {!music.missing && scripts && (
        <button onClick={music.toggle}>
          {music.muted ? "Sesi aç" : "Sesi kapat"}
        </button>
      )}
      {!scripts ? (
        failed ? (
          <button
            onClick={() => {
              setFailed(false)
              retry(attempt + 1)
            }}
          >
            Yeniden dene
          </button>
        ) : (
          <p>Yükleniyor…</p>
        )
      ) : (
        <section key={scene} data-scene={scene}>
          {scene === "gallery" ? (
            <Gallery photos={scripts.photos} />
          ) : scene === "cake" ? (
            <Cake lines={scripts.cake} lit={flow.lit} blow={flow.blow} />
          ) : scene === "envelope" ? (
            <Envelope
              lines={scripts.envelope}
              open={flow.open}
              onOpen={flow.openLetter}
            />
          ) : (
            <Lines lines={scripts[scene]} />
          )}
          {scene === "final" ? (
            <>
              <button onClick={flow.restart}>Baştan başla</button>
              <button onClick={flow.revisit}>Mektuba dön</button>
            </>
          ) : (
            (scene !== "cake" || !flow.lit) &&
            (scene !== "envelope" || flow.open) && (
              <button onClick={() => flow.advance(scene)}>
                {scene === "envelope" ? "Finale geç" : "Devam et"}
              </button>
            )
          )}
        </section>
      )}
    </div>
  )
}
