import path from "node:path"
import { access } from "./time"

export function contentRoot() {
  const root = path.resolve(process.env.CONTENT_DIR ?? "content")
  const publicDir = path.resolve("public")
  if (root === publicDir || root.startsWith(publicDir + path.sep))
    throw Error("CONTENT_DIR özel bir dizin olmalı")
  return root
}
export function validateRuntime() {
  access()
  contentRoot()
  const url = new URL(process.env.APP_URL ?? "https://hilalimm.dynvel.com")
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.origin !== url.href.slice(0, -1)
  )
    throw Error("APP_URL bir HTTP(S) origin olmalı")
}
