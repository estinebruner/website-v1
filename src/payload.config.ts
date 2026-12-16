import path from "path"
import { sqliteAdapter } from "@payloadcms/db-sqlite"
import { lexicalEditor } from "@payloadcms/richtext-lexical"
import { en as adminLanguage } from "@payloadcms/translations/languages/en"
import { buildConfig } from "payload"
import { fileURLToPath } from "url"
import { Admins } from "./collections/Admins"
import { Media } from "./collections/Media"
import { PressCoverage } from "./collections/PressCoverage"
import { migrations } from "./migrations/index"

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Required in production. Generate one with: openssl rand -hex 32
const secret = process.env.PAYLOAD_SECRET
if (!secret && process.env.NODE_ENV === "production") {
  throw new Error("PAYLOAD_SECRET must be set in production.")
}

export default buildConfig({
  secret: secret || "local-development-only-secret",
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  // Only these origins may send logged-in requests to the admin and API.
  cors: process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : undefined,
  csrf: process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : undefined,
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  db: sqliteAdapter({
    client: {
      // A single SQLite file. On the server, keep it outside the app folder,
      // e.g. DATABASE_URL=file:/var/lib/amethyst-care/payload.db
      url: process.env.DATABASE_URL || "file:./data/payload.db",
    },
    // Schema changes are applied with migrations (pnpm migrate), never automatically in production.
    push: process.env.NODE_ENV !== "production",
    prodMigrations: migrations,
  }),
  editor: lexicalEditor(),
  i18n: {
    fallbackLanguage: "en",
    supportedLanguages: { en: adminLanguage },
  },
  collections: [Admins, Media, PressCoverage],
  // GraphQL isn't used by the site; turning it off removes an unused entry point.
  graphQL: { disable: true },
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  telemetry: false,
})
