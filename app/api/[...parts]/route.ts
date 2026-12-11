import { open, readFile } from "node:fs/promises"
import { Readable } from "node:stream"
import { access } from "../../../lib/time"
import { config, file } from "../../../lib/content"
export const dynamic = "force-dynamic"
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
}
function empty(status: number) {
  return new Response(null, { status, headers })
}
export async function GET(
  req: Request,
  { params }: { params: Promise<{ parts: string[] }> },
) {
  const route = (await params).parts.join("/")
  try {
    if (route === "health") return Response.json({ ok: true }, { headers })
    const c = await config()
    if (route === "time") {
      const clock = access()
      return Response.json(
        {
          ...clock,
          lines: clock.state === "COUNTDOWN" ? c.countdown : c.locked,
          lockedLines: c.locked,
        },
        { headers },
      )
    }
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
      const body = await readFile(await file("", c.letter, /\.txt$/), "utf8")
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
      await file(
        music ? "music" : "photos",
        name,
        music ? /\.mp3$/i : /\.(png|jpe?g|webp)$/i,
      ),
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
