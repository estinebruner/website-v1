import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Independent & Assisted Living",
  description:
    "Help residents stay independent, connected, and on track with daily routines, without adding to your team’s workload.",
}

export default function SeniorLivingPage() {
  return <AudiencePage audience={audiences["senior-living"]} />
}
