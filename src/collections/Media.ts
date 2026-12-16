import type { CollectionConfig } from "payload"
import { isFullAdmin } from "./Admins"

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    create: isFullAdmin,
    update: isFullAdmin,
    delete: isFullAdmin,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
  ],
  upload: {
    // Keep uploads outside the app folder on the server so deploys don't remove them,
    // e.g. MEDIA_DIR=/var/lib/amethyst-care/media
    staticDir: process.env.MEDIA_DIR || "data/media",
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/gif"],
  },
}
