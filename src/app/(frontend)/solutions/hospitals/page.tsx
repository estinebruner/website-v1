import type { Metadata } from "next"
import AudiencePage from "../audience-page"
import { audiences } from "../audience-data"

export const metadata: Metadata = {
  title: "Amethyst Care for Hospitals",
  description:
    "Help patients stay on track with medications and recovery at home after discharge, to help reduce avoidable readmissions.",
}

export default function HospitalsPage() {
  return <AudiencePage audience={audiences.hospitals} />
}
