import Image from "next/image"
import Link from "next/link"
import type { Audience } from "./audience-data"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"
import DeckEvidence from "../deck-evidence"
import { contactHref } from "../contact/options"

export default function AudiencePage({ audience }: { audience: Audience }) {
  return (
    <div className="inner-page overflow-x-hidden">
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
                <Link className="button" href={contactHref({ inquiry: "pilot" })}>
                  Talk to us about a pilot <span aria-hidden="true">→</span>
                </Link>
                <Link className="text-link" href="/case-studies">
                  See the pilot results
                </Link>
              </div>
            </div>
            <div className="audience-photo-card">
              <Image
                src={audience.heroImage}
                alt={audience.heroImageAlt}
                width={1024}
                height={1280}
                sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1180px) 45vw, 500px"
                priority
              />
              <div className="audience-signal">
                <span />
                {audience.heroSignal}
              </div>
            </div>
          </div>
        </section>

        <section className="section audience-challenge">
          <div className="container audience-challenge-grid">
            <div>
              <span className="section-kicker">The challenge</span>
              <h2>{audience.challengeTitle}</h2>
            </div>
            <div className="min-w-0">
              <p className="text-lg leading-relaxed text-slate-600">{audience.challenge}</p>
              <p className="mt-6 border-l-4 border-indigo-600 bg-indigo-50 p-6 text-lg font-semibold leading-relaxed text-indigo-950">{audience.emphasis}</p>
            </div>
          </div>
        </section>

        <section className="section audience-benefits">
          <div className="container">
            <div className="section-heading centered">
              <span className="section-kicker">How we help</span>
              <h2>What changes for your {audience.people}.</h2>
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

        <DeckEvidence setting={audience.evidenceSetting} />

        <section className="bg-white py-20 lg:py-28">
          <div className="container">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Making the numbers work</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-medium leading-tight lg:text-5xl">See what it’s worth, using your own numbers.</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {audience.roi.map(item => (
                <article key={item.title} className="min-w-0 rounded-xl border border-indigo-100 bg-slate-50 p-7">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">We agree on what to measure before launch, count each benefit once, and include every cost. We don’t promise a fixed return.</p>
          </div>
        </section>

        {audience.hospitalAtHome && (
          <section id="hospital-at-home" className="scroll-mt-10 bg-indigo-50 py-20 lg:py-28">
            <div className="container grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Hospital at home</p>
                <h2 className="mt-4 text-3xl font-medium leading-tight lg:text-5xl">Hospital care, at home.</h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">If you run a hospital-at-home program, the Companion helps patients stay on track with their recovery between clinical visits. It adds to your clinical service. It doesn’t replace monitoring, clinical judgment, or emergency response.</p>
              </div>
              <div className="rounded-xl border border-indigo-100 bg-white p-8">
                <h3 className="text-2xl font-medium">One program, from the hospital to home.</h3>
                <p className="mt-5 text-base leading-relaxed text-slate-600">Set up the Companion before the patient leaves the hospital, match reminders to their home care plan, and agree who on your team checks in. Then track how many patients finish their care safely at home, unplanned transfers back to the hospital, patient confidence, and staff time.</p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">The real question is whether you can care for more patients at home without adding cost. We’ll compare the full cost of care with your current approach, not just the cost of a bed day.</p>
              </div>
            </div>
          </section>
        )}

        <section className="bg-[#24264f] py-20 text-white lg:py-24">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Privacy & integration</p>
              <h2 className="mt-4 text-3xl font-medium leading-tight lg:text-4xl">Privacy and security, reviewed with your team.</h2>
              <p className="mt-6 text-base leading-relaxed text-slate-200">Before launch, we’ll go through HIPAA and GDPR requirements with you: how data is handled, who can see it, and the agreements you need. Your own privacy review still applies.</p>
            </div>
            <div className="border-t border-indigo-300/30 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="text-2xl font-medium">Connect to the systems you already use.</h3>
              <p className="mt-5 text-base leading-relaxed text-slate-200">We can connect Amethyst Care to your existing systems. We’ll agree with your team on what’s possible, what data is shared, and how long it will take.</p>
              <Link href={contactHref({ inquiry: "integration" })} className="mt-6 inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-8 focus-visible:ring-2">Ask about privacy and integration →</Link>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 lg:py-20">
          <div className="container grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div><p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Funding & reimbursement</p><h2 className="mt-4 text-3xl font-medium leading-tight">Could it be reimbursed?</h2></div>
            <div><p className="text-lg leading-relaxed text-slate-600">{audience.reimbursement}</p><p className="mt-5 text-sm leading-relaxed text-slate-600">Your billing, clinical, and compliance teams will need to confirm coverage. We don’t promise any billing code or payment.</p></div>
          </div>
        </section>

        <section className="section audience-workflow">
          <div className="container audience-workflow-grid">
            <div className="workflow-intro">
              <span className="section-kicker light">How a pilot works</span>
              <h2>Start small. See results. Then grow.</h2>
              <p>
                We provide the devices, setup, training, support, and dashboard
                you need to try Amethyst Care with your own {audience.people}.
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
              <span className="section-kicker">What we’ll measure</span>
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
            <Link className="button" href={contactHref({ inquiry: "pilot" })}>
              Plan your pilot <span aria-hidden="true">→</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              These are goals we’ll measure together using your own data, not
              guaranteed results.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
