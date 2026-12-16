import { revalidatePath, revalidateTag } from "next/cache"
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload"

let warnedOutsideNext = false

function invalidatePress(logger: { info: (message: string) => void }) {
  try {
    revalidateTag("press-coverage", { expire: 0 })
    revalidatePath("/press")
  } catch {
    // Command-line imports run outside the website, so they can't refresh the page
    // directly. The Press page picks up changes on its own within 10 minutes.
    if (!warnedOutsideNext) {
      warnedOutsideNext = true
      logger.info("Saved. The Press page will show this change within 10 minutes.")
    }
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
