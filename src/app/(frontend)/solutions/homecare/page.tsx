import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Homecare Organizations",
  description:
    "Help homecare teams support clients with voice-based routines and engagement between scheduled visits.",
}

export default function HomecarePage() {
  return <AudiencePage audience={audiences.homecare} />
}
