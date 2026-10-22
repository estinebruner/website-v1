import Link from "next/link"

export default function LegalPage({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="legal-page">
      <header className="contact-header">
        <div className="nav-wrap">
          <Link className="logo" href="/" aria-label="Amethyst Care home">
            <img src="/amethyst-assets/amethyst-logo.png" alt="" />
            <span>Amethyst Care</span>
          </Link>
          <Link className="button button-small" href="/">
            Back to home
          </Link>
        </div>
      </header>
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
