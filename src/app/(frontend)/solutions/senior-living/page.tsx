import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Independent & Assisted Living",
  description:
    "Provide residents with accessible companionship, routine support, and continuous engagement.",
}

export default function SeniorLivingPage() {
  return <AudiencePage audience={audiences["senior-living"]} />
}
