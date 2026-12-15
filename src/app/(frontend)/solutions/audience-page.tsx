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
                  Discuss a 90-day pilot <span aria-hidden="true">→</span>
                </Link>
                <Link className="text-link" href="/case-studies">
                  Explore our evidence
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
              <span className="section-kicker">The opportunity</span>
              <h2>Better outcomes depend on what happens between visits.</h2>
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

        <section aria-labelledby="portal-heading" className="bg-white py-20 lg:py-28">
          <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Care portal</p>
              <h2 id="portal-heading" className="mt-4 text-3xl font-medium leading-tight lg:text-5xl">
                See how your {audience.people} are doing between visits.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">{audience.portal}</p>
              <ul className="mt-7 space-y-3 text-base text-slate-700">
                {[
                  "Completed and missed reminders",
                  "Responses to well-being check-ins",
                  "Changes in routine and engagement over time",
                  `Which ${audience.people} may need a follow-up call`,
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-indigo-600">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-relaxed text-slate-700">
                With better insight into the health of your {audience.people} between
                visits, your team can make better-informed decisions, which could
                support improved health outcomes.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                The portal supports your team&apos;s professional judgment and does not
                diagnose any condition. It is not an emergency monitoring service,
                and outcomes are not guaranteed.
              </p>
            </div>
            <div className="min-w-0 overflow-hidden rounded-xl border border-indigo-100 bg-indigo-50 p-4 shadow-[0_24px_60px_-36px_rgba(49,46,110,.5)]">
              <Image
                src="/amethyst-assets/portal/engagement-comparison.png"
                alt="Example of the Amethyst Care portal showing completed and missed interactions"
                width={1280}
                height={720}
                sizes="(max-width: 1024px) calc(100vw - 40px), 560px"
                className="h-auto w-full rounded-md"
              />
              <p className="mt-3 px-1 text-xs text-slate-600">Portal screen shown for illustration.</p>
            </div>
          </div>
        </section>

        <DeckEvidence setting={audience.evidenceSetting} />

        <section className="bg-white py-20 lg:py-28">
          <div className="container">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Return on investment</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-medium leading-tight lg:text-5xl">Build the business case with your own numbers.</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {audience.roi.map(item => (
                <article key={item.title} className="min-w-0 rounded-xl border border-indigo-100 bg-slate-50 p-7">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">Agree the starting measures and review period before launch. Count each benefit once, distinguish potential savings from capacity released, and include all implementation and running costs. No fixed financial return is promised.</p>
          </div>
        </section>

        {audience.hospitalAtHome && (
          <section id="hospital-at-home" className="scroll-mt-10 bg-indigo-50 py-20 lg:py-28">
            <div className="container grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Hospital at home</p>
                <h2 className="mt-4 text-3xl font-medium leading-tight lg:text-5xl">Extend hospital care beyond the building.</h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">For hospitals delivering care at home, the Amethyst Care Companion can reinforce recovery routines and maintain connection between clinical contacts. It complements your clinical service; it does not replace monitoring, professional judgment, or emergency response.</p>
              </div>
              <div className="rounded-xl border border-indigo-100 bg-white p-8">
                <h3 className="text-2xl font-medium">The same buyer. A connected care model.</h3>
                <p className="mt-5 text-base leading-relaxed text-slate-600">Introduce support before the patient leaves the hospital, align prompts with the home-care plan, and define how your team reviews engagement. Evaluate safe completion of care at home, unplanned transfers, patient confidence, and staff time per episode.</p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">The ROI question is whether your hospital can support more care at home sustainably. Compare the full cost of delivery and clinical outcomes with the relevant alternative—not simply the cost of a bed day.</p>
              </div>
            </div>
          </section>
        )}

        <section className="bg-[#24264f] py-20 text-white lg:py-24">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">Privacy & system fit</p>
              <h2 className="mt-4 text-3xl font-medium leading-tight lg:text-4xl">HIPAA and GDPR compliance belong in the deployment conversation.</h2>
              <p className="mt-6 text-base leading-relaxed text-slate-200">Work with our team to review applicable HIPAA and GDPR requirements, data handling, access responsibilities, and required agreements before deployment. Compliance depends on the complete service and its use; this page is not a certification or a substitute for your organization’s privacy review.</p>
            </div>
            <div className="border-t border-indigo-300/30 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="text-2xl font-medium">Connect with the systems you already use.</h3>
              <p className="mt-5 text-base leading-relaxed text-slate-200">We can integrate with existing systems to support connected care and reduce disconnected workflows. We agree the scope, compatibility, data permissions, and implementation effort with your team—without assuming every connection is available out of the box.</p>
              <Link href={contactHref({ inquiry: "integration" })} className="mt-6 inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-8 focus-visible:ring-2">Discuss integration and privacy requirements →</Link>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 lg:py-20">
          <div className="container grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div><p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Funding & reimbursement</p><h2 className="mt-4 text-3xl font-medium leading-tight">Explore the reimbursement pathway.</h2></div>
            <div><p className="text-lg leading-relaxed text-slate-600">{audience.reimbursement}</p><p className="mt-5 text-sm leading-relaxed text-slate-600">Coverage and eligibility must be confirmed by your billing, clinical, and compliance teams. No specific billing code, coverage decision, or payment is implied.</p></div>
          </div>
        </section>

        <section className="section audience-workflow">
          <div className="container audience-workflow-grid">
            <div className="workflow-intro">
              <span className="section-kicker light">Focused deployment</span>
              <h2>Start small. Learn quickly. Scale with confidence.</h2>
              <p>
                We provide the hardware, onboarding, support, and platform access
                needed to evaluate the Amethyst Care Companion in your real care environment.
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
            <Link className="button" href={contactHref({ inquiry: "pilot" })}>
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
