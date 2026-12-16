import type { Metadata } from "next"
import document from "../legal-content/privacy-policy"
import LegalPage from "../legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy | Amethyst Care",
}

export default function PrivacyPolicyPage() {
  return <LegalPage document={document} />
}
