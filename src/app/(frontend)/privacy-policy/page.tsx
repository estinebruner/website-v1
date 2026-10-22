import type { Metadata } from "next"
import LegalPage from "../legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy | Amethyst Care",
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="Information about how Amethyst Care handles personal data and privacy."
    />
  )
}
