import type { Metadata } from "next"
import Link from "next/link"
import ContactForm from "./contact-form"

export const metadata: Metadata = {
  title: "Contact Amethyst Care",
  description:
    "Talk to Amethyst Care about a pilot program for your hospital, senior living community, or care organization.",
}

export default function ContactPage() {
  return (
    <div className="contact-page">
      <header className="contact-header">
        <div className="nav-wrap">
          <Link className="logo" href="/" aria-label="Amethyst Care home">
            <img src="/amethyst-assets/amethyst-logo.png" alt="" />
            <span>Amethyst Care</span>
          </Link>
          <nav className="contact-nav" aria-label="Contact page navigation">
            <Link href="/#solution">Solution</Link>
            <Link href="/#outcomes">Outcomes</Link>
            <Link href="/#deployment">Deployment</Link>
            <Link href="/team">Team</Link>
          </nav>
          <Link className="button button-small" href="/">
            Back to home
          </Link>
        </div>
      </header>

      <main className="contact-main">
        <div className="contact-glow" />
        <div className="container contact-grid">
          <section className="contact-intro">
            <span className="section-kicker">Contact Amethyst Care</span>
            <h1>Let&apos;s extend the reach of your care team.</h1>
            <p>
              Tell us about your organization, the population you serve, and the
              outcomes you want to improve. We&apos;ll help you explore the
              right next step.
            </p>

            <div className="contact-details">
              <div>
                <span className="contact-detail-icon" aria-hidden="true">
                  01
                </span>
                <div>
                  <strong>Discuss your priorities</strong>
                  <small>
                    Resident engagement, care-plan adherence, operational
                    efficiency, or a combination.
                  </small>
                </div>
              </div>
              <div>
                <span className="contact-detail-icon" aria-hidden="true">
                  02
                </span>
                <div>
                  <strong>Shape a focused pilot</strong>
                  <small>
                    Define the resident group, timeline, workflows, and success
                    measures together.
                  </small>
                </div>
              </div>
              <div>
                <span className="contact-detail-icon" aria-hidden="true">
                  03
                </span>
                <div>
                  <strong>Evaluate real impact</strong>
                  <small>
                    Use portal analytics and team feedback to understand the
                    opportunity for scale.
                  </small>
                </div>
              </div>
            </div>

            <a className="contact-email" href="mailto:info@amethystcare.ie">
              Prefer email? <strong>info@amethystcare.ie</strong>
            </a>
          </section>

          <section
            className="contact-card"
            aria-labelledby="contact-form-title"
          >
            <div className="contact-card-heading">
              <span>Start a conversation</span>
              <h2 id="contact-form-title">Tell us how we can help.</h2>
              <p>Fields marked by the browser as required must be completed.</p>
            </div>
            <ContactForm />
          </section>
        </div>
      </main>

      <footer className="contact-footer">
        <div className="container footer-bottom">
          <span>© 2026 Amethyst Care. All rights reserved.</span>
          <div className="footer-legal">
            <Link href="/terms-of-service">Terms of Service</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
          <span>
            Helping care organizations extend the reach of human care.
          </span>
        </div>
      </footer>
    </div>
  )
}
