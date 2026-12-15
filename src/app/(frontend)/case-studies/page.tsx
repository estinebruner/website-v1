import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../contact/options"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

const collaborations = [
  {
    logo: "/amethyst-assets/partners/tcd-logo.png",
    name: "Trinity College Dublin",
    label: "Research study",
    description:
      "An eight-week study with older adults aged 65–85 looked at whether the Companion was easy to use and helped with daily routines.",
    href: "/case-studies/trinity-college-dublin",
  },
  {
    logo: "/amethyst-assets/partners/ohio-living.png",
    name: "Ohio Living",
    label: "Independent living pilot",
    description:
      "Residents used the Companion for eight weeks for medication and task reminders, conversation, and support between staff visits.",
    href: "/case-studies/ohio-living",
  },
  {
    logo: "/amethyst-assets/partners/lake-county-council-on-aging-logo.jpg",
    name: "Lake County Council on Aging",
    label: "Aging services pilot",
    description:
      "Older adults living on their own at home used the Companion for eight weeks for reminders and company.",
    href: "/case-studies/lake-county-council-on-aging",
  },
]

export const metadata: Metadata = {
  title: "Case Studies | Amethyst Care",
  description:
    "See results from Amethyst Care pilots with Ohio Living, Lake County Council on Aging, and Trinity College Dublin.",
}

export default function CaseStudiesPage() {
  return (
    <div className="inner-page">
      <SiteHeader />
      <main>
        <section className="editorial-hero">
          <div className="container editorial-hero-inner">
            <span className="section-kicker">
              Pilot results
            </span>
            <h1>What happened when older adults tried Amethyst Care.</h1>
            <p>
              We’ve run pilots with a senior living community, an aging services
              organization, and university researchers to see what works in
              real life.
            </p>
          </div>
        </section>

        <section className="section studies-section">
          <div className="container">
            <div className="studies-intro">
              <span className="section-kicker">Our pilots</span>
              <h2>Does it help in real life?</h2>
              <p>
                Each pilot starts with a clear group of people, clear goals, and
                honest feedback from the people giving and receiving care.
              </p>
            </div>
            <div className="study-grid">
              {collaborations.map((study, index) => (
                <article className="study-card" key={study.name}>
                  <div className="study-logo">
                    <Image
                      src={study.logo}
                      alt={`${study.name} logo`}
                      width={240}
                      height={100}
                    />
                  </div>
                  <span>
                    {String(index + 1).padStart(2, "0")} · {study.label}
                  </span>
                  <h3>{study.name}</h3>
                  <p>{study.description}</p>
                  {study.href && (
                    <Link
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-950 focus-visible:rounded focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4"
                      href={study.href}
                    >
                      Read the case study <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section evidence-section">
          <div className="container evidence-grid">
            <div>
              <span className="section-kicker light">How we measure</span>
              <h2>Results your team can use.</h2>
            </div>
            <div className="evidence-list">
              <article>
                <strong>01</strong>
                <div>
                  <h3>Agree what matters</h3>
                  <p>
                    Choose the people, the routines, and the results that matter
                    to your organization.
                  </p>
                </div>
              </article>
              <article>
                <strong>02</strong>
                <div>
                  <h3>Measure real use</h3>
                  <p>
                    Use dashboard data and feedback from participants and staff
                    to see what’s working.
                  </p>
                </div>
              </article>
              <article>
                <strong>03</strong>
                <div>
                  <h3>Decide what’s next</h3>
                  <p>
                    Use what you learned to decide whether to expand.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section studies-cta">
          <div className="container cta-inner">
            <span className="section-kicker">
              Your organization could be next
            </span>
            <h2>Run a pilot with your own people.</h2>
            <p>
              Talk to us about a 90-day pilot and the results your team needs
              to decide.
            </p>
            <Link className="button" href={contactHref({ inquiry: "pilot" })}>
              Talk to us about a pilot <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
