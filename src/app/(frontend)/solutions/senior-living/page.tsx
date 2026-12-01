import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Independent & Assisted Living",
  description:
    "Support patient independence and connection while evaluating staff capacity, service quality, and return on investment.",
}

export default function SeniorLivingPage() {
  return <AudiencePage audience={audiences["senior-living"]} />
}
