import { getCollection, type CollectionEntry } from "astro:content"

const base = import.meta.env.BASE_URL.replace(/\/$/, "")
const noteMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

type NoteEntry = CollectionEntry<"notes">
export type DatedNote = NoteEntry & { slug: string; data: { date: Date } }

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

export function noteParams({ slug, data: { date } }: DatedNote) {
  return {
    year: String(date.getUTCFullYear()).padStart(4, "0"),
    month: noteMonths[date.getUTCMonth()],
    day: String(date.getUTCDate()),
    slug,
  }
}

export function notePath(note: DatedNote) {
  const { year, month, day, slug } = noteParams(note)
  return localPath(`/${year}/${month}/${day}/${slug}/`)
}

export function tagPath(tag: string) {
  return localPath(`/tags/${encodeURIComponent(tag)}/`)
}

export async function getPosts() {
  return (await getCollection("posts")).sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

function noteDate({ id, filePath, data }: NoteEntry) {
  const folders = filePath?.split("/").slice(2, -1) ?? []
  if (folders.length === 0 && data.date) return data.date

  const [year = "", month = "", day = ""] = folders
  const monthNumber = noteMonths.indexOf(month) + 1
  if (folders.length === 3 && /^\d{4}$/.test(year) && monthNumber && /^[1-9]\d?$/.test(day)) {
    const isoDay = `${year}-${String(monthNumber).padStart(2, "0")}-${day.padStart(2, "0")}`
    const date = new Date(`${isoDay}T00:00:00Z`)
    if (Number.isFinite(date.getTime()) && date.toISOString().startsWith(isoDay)) return date
  }

  throw new Error(`Invalid note date for ${filePath ?? id}. Use content/notes/YYYY/Mon/D/slug.md with a valid calendar date, or provide a date for a flat note.`)
}

function dateNote(note: NoteEntry): DatedNote {
  return {
    ...note,
    slug: note.id.slice(note.id.lastIndexOf("/") + 1),
    data: { ...note.data, date: noteDate(note) },
  }
}

export async function getNotes() {
  return (await getCollection("notes")).map(dateNote).sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}
