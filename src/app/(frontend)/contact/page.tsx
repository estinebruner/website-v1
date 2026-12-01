import type { Metadata } from "next"
import ContactForm from "./contact-form"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export const metadata: Metadata = {
  title: "Contact Amethyst Care",
  description:
    "Talk to Amethyst Care about a pilot program for your hospital, senior living community, or care organization.",
}

export default function ContactPage() {
  return (
    <div className="contact-page">
      <SiteHeader />

      <main className="contact-main">
        <div className="contact-glow" />
        <div className="container contact-grid">
          <section className="contact-intro">
            <span className="section-kicker">Contact Amethyst Care</span>
            <h1>Let&apos;s build your value-based care case.</h1>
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
                    Avoidable readmissions, care-plan follow-through, workforce
                    capacity, and the measures your organization owns.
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
                    Define the care population, baseline, workflows, and success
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
                    Use platform analytics and team feedback to understand the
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
            </div>
            <ContactForm />
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
