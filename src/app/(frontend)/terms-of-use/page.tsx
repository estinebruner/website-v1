import type { Metadata } from "next"
import document from "../legal-content/terms-of-use"
import LegalPage from "../legal-page"

export const metadata: Metadata = {
  title: "Terms of Use | Amethyst Care",
}

export default function TermsOfUsePage() {
  return <LegalPage document={document} />
}
