import type { CollectionConfig } from "payload"
import { revalidatePressChange, revalidatePressDelete } from "../hooks/revalidatePress"

function validateLink(value: unknown, { siblingData }: { siblingData?: Record<string, unknown> }) {
  if (!value) return true
  try {
    const url = new URL(String(value))
    if (url.protocol !== "https:" || url.username || url.password) return "Enter a public HTTPS link."
    const host = url.hostname.toLowerCase().replace(/^www\./, "")
    const kind = siblingData?.mediaType
    if (kind === "video" && !["youtube.com", "youtu.be"].includes(host)) return "Use a YouTube video link."
    if (kind === "podcast" && !["open.spotify.com", "podcasts.apple.com"].includes(host)) return "Use a Spotify or Apple Podcasts link."
    if (kind === "linkedin" && host !== "linkedin.com") return "Use the original LinkedIn post or repost link."
    return true
  } catch {
    return "Enter a valid HTTPS link."
  }
}

export const PressCoverage: CollectionConfig = {
  slug: "press-coverage",
  labels: { singular: "Press feature", plural: "Press coverage" },
  admin: {
    group: "Website content",
    useAsTitle: "title",
    defaultColumns: ["title", "mediaType", "source", "publicationDate", "_status"],
    description: "Add an article, YouTube appearance, podcast, or curated LinkedIn post. Publish to display it on /press. LinkedIn highlights are curated, not automatically synchronized.",
  },
  access: {
    read: ({ req }) => req.user ? true : { _status: { equals: "published" } },
    create: ({ req }) => req.user?.collection === "admins",
    update: ({ req }) => req.user?.collection === "admins",
    delete: ({ req }) => req.user?.collection === "admins",
  },
  versions: { drafts: true },
  hooks: {
    afterChange: [revalidatePressChange],
    afterDelete: [revalidatePressDelete],
  },
  fields: [
    { name: "title", type: "text", required: true, admin: { description: "Use a short, accessible headline. Paraphrase external titles where appropriate." } },
    { name: "mediaType", type: "select", required: true, defaultValue: "article", options: [
      { label: "Article / news", value: "article" },
      { label: "YouTube video", value: "video" },
      { label: "Podcast", value: "podcast" },
      { label: "LinkedIn highlight", value: "linkedin" },
    ] },
    { name: "source", type: "text", required: true, admin: { description: "Publication, channel, podcast, or LinkedIn account name." } },
    { name: "link", type: "text", required: true, validate: validateLink, admin: { description: "Paste the original HTTPS article, video, episode, or LinkedIn post URL. No embed code is needed." } },
    { name: "summary", type: "textarea", maxLength: 500 },
    { name: "publicationDate", type: "date", admin: { description: "Original publication date, if known. Leave blank rather than guessing." } },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { description: "The newest featured article becomes the lead story." } },
    { name: "linkedinKind", type: "select", defaultValue: "post", options: [
      { label: "Post", value: "post" }, { label: "Repost", value: "repost" },
    ], admin: { condition: (_, siblingData) => siblingData.mediaType === "linkedin" } },
  ],
}
