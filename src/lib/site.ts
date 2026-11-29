import { getCollection, type CollectionEntry } from "astro:content"

const base = import.meta.env.BASE_URL.replace(/\/$/, "")
const noteMonth = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })

export const title = "Phillip Carter"
export const description = "Phillip Carter's spot on the web."

export const canonicalOrigin = "https://phillipcarter.dev"

export function canonicalUrl(path: string) {
  const pathname = base && path.startsWith(`${base}/`) ? path.slice(base.length) : path
  return `${canonicalOrigin}${pathname}`
}

export function localPath(path: string) {
  return `${base}${path}`
}

export function postPath(id: string) {
  return localPath(`/posts/${id}/`)
}

export function noteParams({ id, data: { date } }: CollectionEntry<"notes">) {
  return {
    year: String(date.getUTCFullYear()).padStart(4, "0"),
    month: noteMonth.format(date),
    day: String(date.getUTCDate()),
    slug: id,
  }
}

export function notePath(note: CollectionEntry<"notes">) {
  const { year, month, day, slug } = noteParams(note)
  return localPath(`/${year}/${month}/${day}/${slug}/`)
}

export function tagPath(tag: string) {
  return localPath(`/tags/${encodeURIComponent(tag)}/`)
}

export async function getPosts() {
  return (await getCollection("posts")).sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getNotes() {
  return (await getCollection("notes")).sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}
