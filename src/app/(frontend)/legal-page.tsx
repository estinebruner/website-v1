import SiteHeader from "./site-header"

export default function LegalPage({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="legal-page">
      <SiteHeader />
      <main className="legal-main">
        <div className="container legal-card">
          <span className="section-kicker">Amethyst Care legal</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="legal-notice">
            <strong>Document update in progress</strong>
            <p>
              This document is currently being prepared for publication. To
              request the current version or ask a legal or privacy question,
              please contact our team.
            </p>
          </div>
          <a
            className="button"
            href={`mailto:info@amethystcare.ie?subject=${encodeURIComponent(`Request for ${title}`)}`}
          >
            Request the current document
          </a>
        </div>
      </main>
    </div>
  )
}
