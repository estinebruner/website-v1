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
    label: "Research collaboration",
    description:
      "An eight-week research pilot helped evaluate how voice technology can support engagement and daily routines for older adults.",
    href: "/case-studies/trinity-college-dublin",
  },
  {
    logo: "/amethyst-assets/partners/ohio-living.png",
    name: "Ohio Living",
    label: "Independent living pilot",
    description:
      "An eight-week pilot explored usability, medication and task reminders, social connection, and practical support between human care touchpoints.",
    href: "/case-studies/ohio-living",
  },
  {
    logo: "/amethyst-assets/partners/lake-county-council-on-aging-logo.jpg",
    name: "Lake County Council on Aging",
    label: "Community aging services pilot",
    description:
      "An eight-week home-based pilot explored usability, social connection, and everyday reminder support for older adults living independently.",
    href: "/case-studies/lake-county-council-on-aging",
  },
]

export const metadata: Metadata = {
  title: "Case Studies | Amethyst Care",
  description:
    "Explore Amethyst Care research, care collaborations, and the approach used to evaluate the Amethyst Care Companion.",
}

export default function CaseStudiesPage() {
  return (
    <div className="inner-page">
      <SiteHeader />
      <main>
        <section className="editorial-hero">
          <div className="container editorial-hero-inner">
            <span className="section-kicker">
              Evidence in real care settings
            </span>
            <h1>Learning alongside the organizations shaping better care.</h1>
            <p>
              We work with research, senior living, and care delivery partners
              to test the Amethyst Care Companion against real needs, workflows,
              and outcomes.
            </p>
          </div>
        </section>

        <section className="section studies-section">
          <div className="container">
            <div className="studies-intro">
              <span className="section-kicker">Selected collaborations</span>
              <h2>From research question to operational insight.</h2>
              <p>
                Every deployment is designed around a defined patient group, measurable
                goals, and structured feedback from the people delivering and
                receiving care.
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
                      Read the pilot study <span aria-hidden="true">→</span>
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
              <span className="section-kicker light">How we evaluate</span>
              <h2>Evidence that is useful to care teams.</h2>
            </div>
            <div className="evidence-list">
              <article>
                <strong>01</strong>
                <div>
                  <h3>Define the care question</h3>
                  <p>
                    Agree the population, workflow, and outcomes that matter to
                    your organization.
                  </p>
                </div>
              </article>
              <article>
                <strong>02</strong>
                <div>
                  <h3>Measure real engagement</h3>
                  <p>
                    Use platform analytics, participant experience, and team
                    feedback to understand adoption and fit.
                  </p>
                </div>
              </article>
              <article>
                <strong>03</strong>
                <div>
                  <h3>Build the scale case</h3>
                  <p>
                    Turn pilot learning into a practical deployment decision
                    grounded in your environment.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="evidence-context" className="section scroll-mt-24 bg-white">
          <div className="container max-w-[900px]">
            <span className="section-kicker">About this evidence</span>
            <h2 className="mt-4 text-3xl font-medium leading-tight lg:text-4xl">Evidence context and limitations</h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
              <p>Amethyst Care reports an eight-week pilot across three Ohio sites. The percentages describe participants who perceived improvements as a result of using the Amethyst Care Companion—not the size of an objectively measured improvement. Participant numbers, a control group, and full methods are not provided in the supporting material.</p>
              <p>The figures of up to $7.50 per hour and up to $30 per person per day are a potential medication-reminder service comparison from Ohio Living feedback, not verified net savings. Actual value depends on the care required, local staffing costs, and the full cost of deployment.</p>
              <p>These are company-supplied pilot findings and individual perspectives, not independently verified clinical evidence or proof of reduced readmissions. Results may not transfer to other care settings. No financial, clinical, or reimbursement outcome is guaranteed.</p>
            </div>
          </div>
        </section>

        <section className="section studies-cta">
          <div className="container cta-inner">
            <span className="section-kicker">
              Your organization could be next
            </span>
            <h2>Design a focused case study around your care priorities.</h2>
            <p>
              Talk to us about a 90-day pilot and the evidence your team needs
              to make a confident decision.
            </p>
            <Link className="button" href={contactHref({ inquiry: "pilot" })}>
              Start a pilot conversation <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
