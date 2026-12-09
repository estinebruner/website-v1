import type { Metadata } from "next"
import ContactForm from "./contact-form"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export const metadata: Metadata = {
  title: "Contact Amethyst Care",
  description:
    "Talk to Amethyst Care about a pilot program for your hospital, senior living community, or care organization.",
}

const offices = [
  {
    city: "Dublin",
    region: "Ireland",
    venue: "Dogpatch Labs",
    lines: [
      "The CHQ Building, Custom House Quay",
      "North Wall, Dublin 1",
      "D01 Y6H7, Ireland",
    ],
    mapLabel: "Ireland office",
    mapQuery: "Dogpatch Labs, The CHQ Building, Custom House Quay, North Wall, Dublin 1, D01 Y6H7, Ireland",
  },
  {
    city: "Mentor",
    region: "Ohio, USA",
    venue: "Mentor office",
    lines: [
      "6990 Spinach Drive",
      "Mentor, Ohio 44060",
      "USA",
    ],
    mapLabel: "Ohio office · Mentor",
    mapQuery: "6990 Spinach Drive, Mentor, Ohio, USA 44060",
  },
  {
    city: "Cleveland",
    region: "Ohio, USA",
    venue: "Global Cardiovascular Innovation Center (GCIC)",
    lines: [
      "10000 Cedar Avenue",
      "Cleveland, Ohio 44106",
      "USA",
    ],
    mapLabel: "Ohio office · Cleveland",
    mapQuery: "Global Cardiovascular Innovation Center, 10000 Cedar Avenue, Cleveland, Ohio, USA 44106",
  },
]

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

        <section
          id="our-offices"
          aria-labelledby="offices-heading"
          className="container relative mt-20 border-t border-indigo-200/70 pt-14 lg:mt-24 lg:pt-16"
        >
          <div className="mb-9 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-800">
              Amethyst Care locations
            </p>
            <h2 id="offices-heading" className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
              Our offices.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Find Amethyst Care in Ireland and the United States. Our Mentor
              and Cleveland offices are separate Ohio locations.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {offices.map((office) => (
              <article
                key={office.city}
                className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-[0_12px_36px_-24px_#373a94]"
              >
                <div className="relative h-48 overflow-hidden border-b border-indigo-100 bg-indigo-50">
                  <iframe
                    title={`Map showing the Amethyst Care ${office.city} office`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                  <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-indigo-900 shadow-sm backdrop-blur">
                    {office.mapLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800">
                        {office.region}
                      </p>
                      <h3 className="mt-2 text-2xl font-medium">{office.city}</h3>
                    </div>
                    <span className="rounded-lg bg-indigo-50 p-3 text-indigo-800">
                      <svg aria-hidden="true" className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </span>
                  </div>
                  <address className="mb-6 text-base not-italic leading-relaxed text-slate-600">
                    <span className="mb-2 block font-semibold text-slate-800">{office.venue}</span>
                    {office.lines.map((line) => <span className="block" key={line}>{line}</span>)}
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View the Amethyst Care ${office.city} office on Google Maps (opens in a new tab)`}
                    className="mt-auto inline-flex min-h-11 items-center gap-3 self-start rounded-md text-sm font-semibold text-indigo-800 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4"
                  >
                    Open in Google Maps <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
