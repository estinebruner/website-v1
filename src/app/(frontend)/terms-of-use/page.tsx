import type { Metadata } from "next"
import LegalPage from "../legal-page"

export const metadata: Metadata = {
  title: "Terms of Use | Amethyst Care",
}

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Terms of Use"
      description="Terms governing access to and use of the Amethyst Care website and digital experiences."
    />
  )
}
