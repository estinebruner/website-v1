/**
 * One-time import of press coverage into this site's database.
 *
 * The 31 items from the old Figma site are saved in scripts/press-export.json:
 *       pnpm payload run scripts/import-press.ts ./scripts/press-export.json
 *
 * Source can also be either:
 *   - the old site's public API, e.g.
 *       pnpm payload run scripts/import-press.ts https://OLD-SITE/api/press-coverage
 *   - or a JSON file saved from that address:
 *       pnpm payload run scripts/import-press.ts ./press-export.json
 *
 * Items whose link already exists are skipped, so it is safe to run twice.
 * Imported items keep their published/draft state.
 */
import { readFile } from "node:fs/promises"
import config from "@payload-config"
import { getPayload } from "payload"

type SourceItem = {
  title?: string
  mediaType?: "article" | "video" | "podcast" | "linkedin"
  source?: string
  link?: string
  summary?: string | null
  publicationDate?: string | null
  featured?: boolean | null
  linkedinKind?: "post" | "repost" | null
  _status?: "draft" | "published" | null
}

async function loadItems(from: string): Promise<SourceItem[]> {
  if (/^https:\/\//.test(from)) {
    const url = new URL(from)
    url.searchParams.set("limit", "500")
    url.searchParams.set("depth", "0")
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Could not read ${url}: HTTP ${response.status}`)
    const body = (await response.json()) as { docs?: SourceItem[] }
    return body.docs ?? []
  }
  const body = JSON.parse(await readFile(from, "utf8")) as { docs?: SourceItem[] } | SourceItem[]
  return Array.isArray(body) ? body : (body.docs ?? [])
}

const from = process.argv.find((arg, i) => i >= 2 && !arg.endsWith(".ts"))
if (!from) {
  console.error("Usage: pnpm payload run scripts/import-press.ts <https URL or JSON file>")
  process.exit(1)
}

const payload = await getPayload({ config })
const items = await loadItems(from)
let created = 0
let skipped = 0

for (const item of items) {
  if (!item.title || !item.source || !item.link) {
    console.warn(`Skipping an item with no title, source, or link: ${JSON.stringify(item).slice(0, 120)}`)
    skipped++
    continue
  }
  const existing = await payload.find({
    collection: "press-coverage",
    where: { link: { equals: item.link } },
    limit: 1,
    draft: true,
    depth: 0,
    // This script only runs from the server's command line, so it acts with full access.
    overrideAccess: true,
  })
  if (existing.totalDocs > 0) {
    skipped++
    continue
  }
  const published = item._status !== "draft"
  await payload.create({
    collection: "press-coverage",
    draft: !published,
    overrideAccess: true,
    data: {
      title: item.title,
      mediaType: item.mediaType ?? "article",
      source: item.source,
      link: item.link,
      summary: item.summary ?? undefined,
      publicationDate: item.publicationDate ?? undefined,
      featured: Boolean(item.featured),
      linkedinKind: item.linkedinKind ?? undefined,
      _status: published ? "published" : "draft",
    },
  })
  created++
}

console.log(`Imported ${created} press item(s); skipped ${skipped}.`)
process.exit(0)
