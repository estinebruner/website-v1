import { revalidatePath, revalidateTag } from "next/cache"
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload"

function invalidatePress(logger: { warn: (message: string) => void }) {
  try {
    revalidateTag("press-coverage", { expire: 0 })
    revalidatePath("/press")
  } catch (error) {
    // CLI imports run outside Next's request/cache context. Do not misreport a
    // successful document import as failed; make the delivery limitation visible.
    logger.warn(`Press cache invalidation could not run in this context. Republish the site after CLI imports. ${error instanceof Error ? error.message : ""}`)
  }
}

export const revalidatePressChange: CollectionAfterChangeHook = ({ doc, req }) => {
  invalidatePress(req.payload.logger)
  return doc
}

export const revalidatePressDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  invalidatePress(req.payload.logger)
  return doc
}
