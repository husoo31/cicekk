import { readFile, realpath, stat } from "node:fs/promises"
import path from "node:path"
import { contentRoot } from "./runtime"
import defaults from "../defaults/config.json"
export type Photo = { file: string; caption: string }
export type Config = Omit<typeof defaults, "photos"> & { photos: Photo[] }
async function file(
  dir: string,
  name: string,
  extension: RegExp,
  root = contentRoot(),
) {
  if (!/^[\w-]+(?:\.[\w-]+)*$/.test(name) || !extension.test(name))
    throw Error("Dosya bulunamadı")
  const base = await realpath(root)
  const publicDir = path.resolve("public")
  if (base === publicDir || base.startsWith(publicDir + path.sep))
    throw Error("Geçersiz dizin")
  const expected = path.join(base, dir, name)
  if (
    (await realpath(expected)) !== expected ||
    !(await stat(expected)).isFile()
  )
    throw Error("Geçersiz yol")
  return expected
}
export async function mediaFile(dir: "music" | "photos", name: string) {
  const extension = dir === "music" ? /\.mp3$/i : /\.(png|jpe?g|webp)$/i
  try {
    return await file(dir, name, extension)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error
    return file(dir, name, extension, path.resolve("defaults"))
  }
}
export async function readLetter(name: string) {
  try {
    return await readFile(await file("", name, /\.txt$/), "utf8")
  } catch (error) {
    if (
      name !== defaults.letter ||
      (error as NodeJS.ErrnoException).code !== "ENOENT"
    )
      throw error
    return readFile(path.resolve("defaults/letter.txt"), "utf8")
  }
}
export async function config(): Promise<Config> {
  try {
    const data = JSON.parse(
      await readFile(await file("", "config.json", /\.json$/), "utf8"),
    )
    const result: Config = { ...defaults, photos: [] }
    for (const key of [
      "opening",
      "countdown",
      "transition",
      "cake",
      "envelope",
      "final",
      "locked",
    ] as const)
      if (
        Array.isArray(data[key]) &&
        data[key].every((s: unknown) => typeof s === "string")
      )
        result[key] = data[key]
    for (const key of ["name", "sender", "music", "letter"] as const)
      if (typeof data[key] === "string") result[key] = data[key]
    if (Array.isArray(data.photos))
      result.photos = data.photos
        .filter(
          (p: Photo) =>
            p && typeof p.file === "string" && typeof p.caption === "string",
        )
        .slice(0, 4)
    return result
  } catch {
    return { ...defaults, photos: [] }
  }
}
