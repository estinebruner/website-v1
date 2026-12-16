import { unstable_cache } from "next/cache"
import { getPayloadClient } from "./payload"

// /press is the only public route for these externally hosted features.
// Every publish, edit, unpublish, and delete invalidates its list and page.
export const getPressCoverage = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: "press-coverage",
      overrideAccess: false,
      draft: false,
      where: { _status: { equals: "published" } },
      sort: ["-publicationDate", "-createdAt"],
      pagination: false,
      depth: 0,
    })
    return result.docs
  },
  // Reset the pre-import cache, including the running preview's in-memory copy.
  ["press-coverage-v6"],
  // Admin edits refresh the page immediately (see hooks/revalidatePress).
  // The 10-minute refresh also picks up items added from the command line.
  { tags: ["press-coverage"], revalidate: 600 },
)
