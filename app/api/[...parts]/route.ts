import { open } from "node:fs/promises"
import { Readable } from "node:stream"
import { access } from "../../../lib/time"
import { birthdayPin, checkPin, hasSession, sessionCookie } from "../../../lib/session"
import { config, mediaFile, readLetter } from "../../../lib/content"
export const dynamic = "force-dynamic"
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
}
function empty(status: number) {
  return new Response(null, { status, headers })
}
export async function POST(
  req: Request,
  { params }: { params: Promise<{ parts: string[] }> },
) {
  if ((await params).parts.join("/") !== "unlock") return empty(404)
  if (access().state !== "ACTIVE") return empty(403)
  const pin = birthdayPin()
  if (!pin) return empty(404)
  if (req.headers.get("content-type") !== "application/json") return empty(415)
  const body: { pin?: unknown } | null = await req.json().catch(() => null)
  const clock = access()
  if (clock.state !== "ACTIVE") return empty(403)
  const status = checkPin(body?.pin, pin)
  if (status !== 204) return empty(status)
  return new Response(null, {
    status,
    headers: { ...headers, "Set-Cookie": sessionCookie(pin, clock) },
  })
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ parts: string[] }> },
) {
  const route = (await params).parts.join("/")
  try {
    if (route === "health") return Response.json({ ok: true }, { headers })
    if (route === "time") {
      const c = await config()
      const clock = access()
      return Response.json(
        {
          ...clock,
          authorized: hasSession(req, clock),
          lines: clock.state === "COUNTDOWN" ? c.countdown : c.locked,
          lockedLines: c.locked,
        },
        { headers },
      )
    }
    const clock = access()
    if (clock.state !== "ACTIVE") return empty(403)
    if (!hasSession(req, clock)) return empty(401)
    const c = await config()
    if (access().state !== "ACTIVE") return empty(403)
    if (route === "scenes")
      return Response.json(
        {
          name: c.name,
          sender: c.sender,
          opening: c.opening,
          transition: c.transition,
          cake: c.cake,
          envelope: c.envelope,
          final: c.final,
          photos: c.photos.map((p) => p.caption),
        },
        { headers },
      )
    if (route === "letter") {
      const body = await readLetter(c.letter)
      return access().state === "ACTIVE"
        ? new Response(body, {
            headers: {
              ...headers,
              "Content-Type": "text/plain; charset=utf-8",
            },
          })
        : empty(403)
    }
    const photo = /^photos\/([0-3])$/.exec(route)
    const music = route === "music"
    if (!photo && !music) return empty(404)
    const name = music ? c.music : c.photos[Number(photo![1])]?.file
    if (!name) return empty(404)
    const handle = await open(
      await mediaFile(music ? "music" : "photos", name),
      "r",
    )
    const { size } = await handle.stat()
    if (access().state !== "ACTIVE") {
      await handle.close()
      return empty(403)
    }
    const type = music
      ? "audio/mpeg"
      : "image/" + name.split(".").pop()!.toLowerCase().replace(/^jpg$/, "jpeg")
    const mediaHeaders = {
      ...headers,
      "Content-Type": type,
      "Accept-Ranges": "bytes",
    }
    let start = 0,
      end = size - 1
    const range = req.headers.get("range")
    if (range !== null) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range)
      if (match && (match[1] || match[2])) {
        start = match[1]
          ? Number(match[1])
          : Math.max(0, size - Number(match[2]))
        if (match[1] && match[2]) end = Math.min(end, Number(match[2]))
      } else start = size
      if (start > end) {
        await handle.close()
        return new Response(null, {
          status: 416,
          headers: { ...headers, "Content-Range": "bytes */" + size },
        })
      }
    }
    if (!size) {
      await handle.close()
      return empty(404)
    }
    return new Response(
      Readable.toWeb(handle.createReadStream({ start, end })) as ReadableStream,
      {
        status: range ? 206 : 200,
        headers: {
          ...mediaHeaders,
          "Content-Length": String(end - start + 1),
          ...(range
            ? { "Content-Range": `bytes ${start}-${end}/${size}` }
            : {}),
        },
      },
    )
  } catch {
    return empty(route === "health" || route === "time" ? 503 : 404)
  }
}
