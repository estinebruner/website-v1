import type { Metadata } from "next"
import document from "../legal-content/terms-of-service"
import LegalPage from "../legal-page"

export const metadata: Metadata = {
  title: "Terms of Service | Amethyst Care",
}

export default function TermsOfServicePage() {
  return <LegalPage document={document} />
}
