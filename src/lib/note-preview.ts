import { markdownToMdast } from "satteri"
import { canonicalUrl, localPath, noteParams, type DatedNote } from "./site"

interface MarkdownNode {
  type: string
  value?: string
  alt?: string | null
  children?: readonly MarkdownNode[]
}

const blockContainers = new Set(["root", "blockquote", "list", "listItem", "table", "tableRow"])

function markdownText(node: MarkdownNode): string {
  if (node.type === "break") return " "
  if (node.type === "image" || node.type === "imageReference") return node.alt ?? ""
  if (node.type === "text" || node.type === "inlineCode" || node.type === "code") return node.value ?? ""
  return node.children?.map(markdownText).join(blockContainers.has(node.type) ? " " : "") ?? ""
}

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" })

export function shorten(text: string, limit: number) {
  const normalized = text.replace(/\s+/g, " ").trim()
  let length = 0
  for (const { index } of graphemes.segment(normalized)) {
    if (length++ < limit) continue
    const clipped = normalized.slice(0, index)
    const wordEnd = clipped.lastIndexOf(" ")
    return `${wordEnd > index * 0.8 ? clipped.slice(0, wordEnd) : clipped.trimEnd()}…`
  }
  return normalized
}

export function noteExcerpt(note: DatedNote) {
  return shorten(markdownText(markdownToMdast(note.body ?? "")), 200)
}

export function notePreview(note: DatedNote, excerpt: string) {
  const { year, month, day, slug } = noteParams(note)
  return {
    url: canonicalUrl(localPath(`/note-previews/${year}/${month}/${day}/${encodeURIComponent(slug)}.jpg`)),
    alt: excerpt ? `${shorten(note.data.title, 140)}. ${excerpt}` : shorten(note.data.title, 140),
  }
}
