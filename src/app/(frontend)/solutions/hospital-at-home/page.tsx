import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Hospital at Home",
  description:
    "Bring accessible routine support and companionship into hospital-at-home pathways.",
}

export default function HospitalAtHomePage() {
  return <AudiencePage audience={audiences["hospital-at-home"]} />
}
