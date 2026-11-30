import type { APIRoute } from "astro"
import sharp from "sharp"
import { noteExcerpt, shorten } from "../../../../../lib/note-preview"
import { getNotes, noteParams, type DatedNote } from "../../../../../lib/site"

export async function getStaticPaths() {
  return (await getNotes()).map((note) => ({ params: noteParams(note), props: { note } }))
}

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="paper"><stop stop-color="#f0eae8"/><stop offset="1" stop-color="#ece3ef"/></linearGradient>
  </defs>
  <path fill="#faf8f6" d="M0 0h1200v630H0z"/>
  <rect x="36" y="36" width="1128" height="558" rx="42" fill="url(#paper)"/>
  <path d="M100 504h1000" stroke="#cbbaca"/>
</svg>`)

async function renderText(text: string, font: string, color: string, maxHeight: number) {
  const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  return sharp({ text: {
    text: `<span foreground="${color}">${escaped}</span>`,
    font, rgba: true, width: 1000, wrap: "word-char",
  } }).resize({ width: 1000, height: maxHeight, fit: "inside", withoutEnlargement: true })
    .png().toBuffer({ resolveWithObject: true })
}

export const GET: APIRoute<{ note: DatedNote }> = async ({ props: { note } }) => {
  const date = note.data.date.toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  })
  const excerpt = noteExcerpt(note)
  const [dateLine, title, body, footer] = await Promise.all([
    renderText(date, "sans-serif 27", "#645862", 35),
    renderText(shorten(note.data.title, 140) || "Note", "serif bold 66", "#693e66", 192),
    excerpt ? renderText(excerpt, "sans-serif 36", "#2e2630", 142) : null,
    renderText("phillipcarter.dev", "sans-serif 27", "#645862", 35),
  ])
  const layers = [
    { input: dateLine.data, left: 100, top: 86 },
    { input: title.data, left: 100, top: 142 },
    { input: footer.data, left: 100, top: 531 },
  ]
  if (body) layers.push({ input: body.data, left: 100, top: 142 + title.info.height + 22 })

  const image = await sharp(background).composite(layers).jpeg({ quality: 88 }).toBuffer()
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } })
}
