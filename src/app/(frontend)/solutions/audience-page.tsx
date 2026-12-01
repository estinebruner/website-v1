import Image from "next/image"
import Link from "next/link"
import type { Audience } from "./audience-data"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export default function AudiencePage({ audience }: { audience: Audience }) {
  return (
    <div className="inner-page">
      <SiteHeader />
      <main>
        <section className="audience-hero">
          <div className="audience-orb" />
          <div className="container audience-hero-grid">
            <div>
              <span className="section-kicker">{audience.eyebrow}</span>
              <h1>{audience.title}</h1>
              <p>{audience.description}</p>
              <div className="hero-actions">
                <Link className="button" href="/contact">
                  Discuss a 90-day pilot <span aria-hidden="true">→</span>
                </Link>
                <Link className="text-link" href="/case-studies">
                  Explore our evidence
                </Link>
              </div>
            </div>
            <div className="audience-device-card">
              <div className="device-ring" />
              <Image
                src="/amethyst-assets/device.png"
                alt="Amethyst Care Companion voice device"
                width={560}
                height={520}
                priority
              />
              <div className="audience-signal">
                <span />
                Voice support active
              </div>
            </div>
          </div>
        </section>

        <section className="section audience-challenge">
          <div className="container audience-challenge-grid">
            <div>
              <span className="section-kicker">The opportunity</span>
              <h2>Better outcomes depend on what happens between contacts.</h2>
            </div>
            <p>{audience.challenge}</p>
          </div>
        </section>

        <section className="section audience-benefits">
          <div className="container">
            <div className="section-heading centered">
              <span className="section-kicker">Built for your care model</span>
              <h2>Clinical priorities. Operational value.</h2>
            </div>
            <div className="benefit-grid">
              {audience.benefits.map((benefit, index) => (
                <article className="benefit-card" key={benefit.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section audience-workflow">
          <div className="container audience-workflow-grid">
            <div className="workflow-intro">
              <span className="section-kicker light">Focused deployment</span>
              <h2>Start small. Learn quickly. Scale with confidence.</h2>
              <p>
                We provide the hardware, onboarding, support, and platform access
                needed to evaluate the Companion in your real care environment.
              </p>
            </div>
            <div className="workflow-steps">
              {audience.workflow.map((step) => (
                <article key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section audience-outcomes">
          <div className="container outcomes-panel">
            <div>
              <span className="section-kicker">Your evaluation scorecard</span>
              <h2>{audience.outcomeTitle}</h2>
            </div>
            <ul>
              {audience.outcomes.map((outcome) => (
                <li key={outcome}>
                  <span aria-hidden="true">✓</span>
                  {outcome}
                </li>
              ))}
            </ul>
            <Link className="button" href="/contact">
              Build your pilot case <span aria-hidden="true">→</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              Measures are proposed evaluation objectives, not demonstrated or guaranteed
              improvements. Clinical and financial impact must be assessed using your
              organization’s data and implementation context.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
