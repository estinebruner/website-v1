import type { Metadata } from "next"
import LegalPage from "../legal-page"

export const metadata: Metadata = {
  title: "Terms of Service | Amethyst Care",
}

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="Terms governing services provided by Amethyst Care to customers and care organizations."
    />
  )
}
