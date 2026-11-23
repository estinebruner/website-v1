import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Hospitals",
  description:
    "Extend patient engagement and routine support beyond bedside interactions with the Amethyst Care Companion.",
}

export default function HospitalsPage() {
  return <AudiencePage audience={audiences.hospitals} />
}
