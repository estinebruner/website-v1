import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Homecare Organizations",
  description:
    "Help homecare clients keep up with medications and daily routines between visits, and show coordinators who needs a call.",
}

export default function HomecarePage() {
  return <AudiencePage audience={audiences.homecare} />
}
