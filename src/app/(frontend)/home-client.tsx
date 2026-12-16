"use client"

import PortalImage from "./portal-image"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import SiteFooter from "./site-footer"
import SiteHeader from "./site-header"
import DeckEvidence from "./deck-evidence"
import { contactHref } from "./contact/options"

const customers = [
  { name: "Hospitals & hospital at home", href: "/solutions/hospitals", title: "Help minimize avoidable readmissions.", text: "Support patients’ recovery at home after discharge, with insight into how they’re doing between visits.", measure: "Evaluate: readmissions, cost of care, and patient connection" },
  { name: "Independent & assisted living", href: "/solutions/senior-living", title: "Help residents stay independent and connected.", text: "Support everyday routines and connection, with consistent care across your communities, without scaling routine workload at the same rate.", measure: "Evaluate: resident independence, engagement, and staff time" },
  { name: "Homecare", href: "/solutions/homecare", title: "Make every visit more informed.", text: "See how clients are doing between home visits, so coordinators can focus follow-up and make every care hour count.", measure: "Evaluate: care-plan follow-through and coordination time" },
]
const partners = [
  ["tcd-logo.png", "Trinity College Dublin"],
  ["enterprise-ireland.png", "Enterprise Ireland"],
  ["eit-health.png", "EIT Health"],
  ["adapt-logo.png", "ADAPT Centre"],
  ["ohio-living.png", "Ohio Living"],
  ["relate-care-logo.png", "RelateCare"],
]
const views = [
  { name: "Overview", screen: "dashboard" as const, description: "See patients, devices, and active schedules at a glance, with daily device use across your organization." },
  { name: "Engagement", screen: "analytics-dashboard" as const, description: "Compare completed and missed reminders and check-ins each day to see where your team should follow up." },
  { name: "Schedules", screen: "schedule-management" as const, description: "Set up medication reminders and check-in questions for each patient, including when they repeat and how long to snooze." },
  { name: "Conversations", screen: "engagement-explorer" as const, description: "Review conversations with the Companion and answers to check-in questions, with access based on each team member’s role." },
]
const action = "inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#4c4fcb] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#373a94] focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4"
const kicker = "text-xs font-bold uppercase tracking-[0.16em] text-[#4447b2]"
const heading = "text-3xl font-medium leading-tight tracking-tight md:text-4xl lg:text-5xl"
const wrap = "mx-auto w-[calc(100%-40px)] max-w-[1200px]"

function ProductImage({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return (
    <div className={`grid min-h-32 place-items-center bg-indigo-50 p-6 text-center text-sm text-slate-700 ${className}`}>
      <svg className="mb-3 h-10 w-10 shrink-0" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="3" width="14" height="18" rx="4" /><path d="M9 9v6m3-8v10m3-8v6" /></svg>
      {alt}
    </div>
  )
  return <Image src={src} alt={alt} width={1280} height={800} priority={priority} className={className} onError={() => setFailed(true)} />
}

function HeroAnimation() {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      poster="/amethyst-assets/homepage-companion-loop-poster.webp"
      preload="metadata"
      aria-label="Animated demonstration of the Amethyst Care Companion voice interface"
      className="aspect-square h-auto w-full object-cover"
    >
      <source src="/amethyst-assets/homepage-companion-loop.mp4" type="video/mp4" />
      Your browser does not support the Amethyst Care Companion animation.
    </video>
  )
}

function CloseGapIcon({ kind }: { kind: "follow-up" | "time" | "measure" | "people" }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-indigo-50 text-[#4c4fcb]" aria-hidden="true">
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {kind === "follow-up" && (
          <>
            <path d="M5 3h11l3 3v15H5z" />
            <path d="M15 3v4h4M8 12l2.2 2.2L16 9" />
          </>
        )}
        {kind === "time" && (
          <>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 7v5l3 2M4 4l2 2M20 4l-2 2" />
          </>
        )}
        {kind === "people" && (
          <>
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5M18 14.5c1.8.8 3 2.7 3 5.5" />
          </>
        )}
        {kind === "measure" && (
          <>
            <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
          </>
        )}
      </svg>
    </span>
  )
}

export default function HomePage() {
  const [view, setView] = useState(0)
  return (
    <div className="overflow-x-hidden bg-white text-[#191c36]">
      <SiteHeader />
      <main>
        <section className="relative border-b border-indigo-100 bg-[linear-gradient(120deg,#ffffff_25%,#eef0ff_100%)] pb-16 pt-36 lg:pb-24 lg:pt-44">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
            <div className="min-w-0">
              <p className={kicker}>Built for value-based care</p>
              <h1 className="mt-6 max-w-2xl text-5xl font-medium leading-[1.07] tracking-[-0.045em] md:text-6xl lg:text-[68px]">
                Keeping people independent<br /><span className="text-[#4c4fcb]">and out of the hospital.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600">
                Enabling value-based care through everyday voice support at home and
                a care portal that gives insight into people’s health between visits. Help
                your organization strengthen care-plan follow-through and extend team
                capacity.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link className={action} href={contactHref({ inquiry: "pilot" })}>Discuss your care priorities <span aria-hidden="true">→</span></Link>
                <Link className="inline-flex min-h-11 items-center text-sm font-semibold text-[#373a94] focus-visible:ring-2" href="/case-studies">Explore our approach ↗</Link>
              </div>
              <p className="mt-8 border-t border-indigo-100 pt-5 text-sm text-slate-600">For health systems, senior living, and care organizations.</p>
            </div>
            <div className="relative min-w-0 lg:pl-4">
              <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,#dfe1ff_0%,rgba(239,240,255,.7)_42%,transparent_72%)]" />
              <div aria-hidden="true" className="absolute -right-10 top-4 h-36 w-36 rounded-full border border-indigo-200/70" />
              <div className="relative mx-auto max-w-[34rem] pb-10">
                <div className="overflow-hidden rounded-[2.5rem] bg-[#eeeafb] shadow-[0_32px_80px_-38px_rgba(49,46,110,.55)]">
                  <HeroAnimation />
                </div>
                <div className="absolute bottom-0 left-1/2 flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center gap-4 rounded-xl border border-indigo-100 bg-white/95 px-5 py-4 shadow-[0_18px_45px_-24px_rgba(35,37,78,.55)] backdrop-blur">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-indigo-50 text-[#4c4fcb]" aria-hidden="true">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                      <path d="M4 12h2m2-4v8m4-12v16m4-12v8m4-4h-2" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#4447b2]">Amethyst Care Companion in action</p>
                    <p className="mt-1 text-sm font-medium text-[#24264f]">Voice-first support, connected to care insight.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-100 py-9">
          <div className={wrap}>
            <div className="flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">Our care, research & innovation ecosystem</p>
              <Link
                href="/partners"
                className="inline-flex min-h-11 items-center text-xs font-bold text-[#4447b2] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4"
              >
                Meet our partners <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </div>
            <div className="mt-7 grid grid-cols-3 items-center gap-7 lg:grid-cols-6 lg:gap-12">
              {partners.map(([file, name]) => <ProductImage key={name} src={`/amethyst-assets/partners/${file}`} alt={name} className="h-14 w-full object-contain" />)}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className={wrap}>
            <div className="grid gap-7 lg:grid-cols-2 lg:gap-20">
              <div><p className={kicker}>The value of staying connected</p><h2 className={`${heading} mt-4`}>Extend care between visits.</h2></div>
              <p className="self-end text-lg leading-relaxed text-slate-600">People are living longer with chronic conditions. Between visits, medications get missed, meals get skipped, and loneliness can set in, and small problems can turn into hospital stays. At the same time, rising costs and staff shortages are increasing pressure on healthcare margins. Amethyst Care gives organizations a scalable way to support people between visits, so human expertise can go further.</p>
            </div>
            <div className="mt-14 grid divide-y divide-indigo-100 border-y border-indigo-100 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {[
                ["01", "Missed medications", "When medications are missed or taken at the wrong time, health can decline and people may end up back in the hospital.", "follow-up"],
                ["02", "Loneliness and isolation", "Loneliness and social isolation are linked to poorer health and more hospital stays.", "people"],
                ["03", "Pressure on margins and staff", "Rising costs and stretched teams make it harder to check in with everyone as often as they need.", "time"],
              ].map(([number, title, text, icon]) => (
                <article key={number} className="px-4 py-9 first:pl-0 lg:px-8">
                  <div className="flex items-center justify-between gap-4">
                    <CloseGapIcon kind={icon as "follow-up" | "time" | "measure" | "people"} />
                    <span className="text-sm font-semibold text-[#4c4fcb]">{number} /</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-medium">{title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <DeckEvidence />

        <section className="bg-[#f5f6fc] py-20 lg:py-28">
          <div className={wrap}>
            <div className="max-w-2xl"><p className={kicker}>Your setting. Your priorities.</p><h2 className={`${heading} mt-4`}>Built around the outcomes your organization owns.</h2></div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {customers.map((customer) => (
                <Link key={customer.name} href={customer.href} className="group flex min-w-0 flex-col rounded-lg border border-indigo-100 bg-white p-7 transition hover:border-indigo-500 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-indigo-600 lg:p-9">
                  <span className={kicker}>{customer.name}</span><h3 className="mt-5 max-w-md text-2xl font-medium leading-tight lg:text-3xl">{customer.title}</h3>
                  <p className="mb-7 mt-4 text-base leading-relaxed text-slate-600">{customer.text}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-100 pt-5"><p className="text-sm text-slate-600">{customer.measure}</p><span aria-hidden="true" className="text-2xl text-[#4c4fcb] transition group-hover:translate-x-1">→</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#23254e] py-20 text-white lg:py-28">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-200">Operational visibility</p>
              <h2 className={`${heading} mt-5`}>Turn everyday engagement into better-informed care.</h2>
              <p className="mt-6 text-base leading-relaxed text-slate-300">A simple voice device supports daily routines at home. The care portal gives your team insight into each person’s health and well-being between visits. That information could help your team make better-informed decisions, act earlier where follow-up may be needed, and support improved health outcomes.</p>
              <ul className="mt-7 space-y-4 text-sm text-slate-200">
                {["See completed and missed reminders and check-ins", "Review responses to well-being check-ins", "Spot changes in routine and engagement over time", "Review activity across sites and care populations", "Bring evidence to operational reviews"].map(text => <li key={text} className="flex gap-3"><span aria-hidden="true" className="text-indigo-200">✓</span>{text}</li>)}
              </ul>
              <Link href="/chatbot-demo" className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-indigo-300 underline-offset-8 focus-visible:ring-2">Explore the conversation preview →</Link>
            </div>
            <div className="min-w-0">
              <div role="tablist" aria-label="Care platform views" className="mb-5 flex flex-wrap gap-2">
                {views.map((item, index) => <button key={item.name} role="tab" aria-selected={view === index} aria-controls="platform-panel" id={`platform-tab-${index}`} onClick={() => setView(index)} className={`min-h-11 rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-white ${view === index ? "border-indigo-100 bg-indigo-100 text-[#24264f]" : "border-indigo-300/40 text-slate-200 hover:bg-indigo-900"}`}>{item.name}</button>)}
              </div>
              <div id="platform-panel" role="tabpanel" aria-labelledby={`platform-tab-${view}`} className="overflow-hidden rounded-lg bg-white text-slate-800 shadow-2xl">
                <div className="border-b border-slate-200 bg-slate-100 px-5 py-3 text-xs font-semibold text-slate-600">AMETHYST CARE / {views[view].name}</div>
                <PortalImage screen={views[view].screen} alt={`${views[view].name} screen in the Amethyst Care portal`} sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, calc(100vw - 40px)" className="aspect-[16/10] h-auto w-full object-cover object-top" />
                <p className="border-t border-slate-100 p-5 text-sm leading-relaxed text-slate-600">{views[view].description}</p>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-300">Platform screens shown for illustration. Portal insights support professional judgment and do not diagnose any condition. The portal is not an emergency monitoring service, and outcomes are not guaranteed.</p>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-24`}>
            <div><p className={kicker}>Start with the business case</p><h2 className={`${heading} mt-5`}>Define success before you deploy.</h2><p className="mt-6 text-lg leading-relaxed text-slate-600">A focused 90-day pilot gives your leadership team a practical framework to evaluate adoption, workflow fit, and the potential for clinical and operational value.</p><Link href={contactHref({ inquiry: "business-case" })} className={`${action} mt-8`}>Build your evaluation plan →</Link></div>
            <div className="divide-y divide-indigo-100 border-y border-indigo-100">
              {[
                ["Agree the outcome", "Choose the patient group, record your starting measures, and define goals such as fewer missed medications, stronger follow-through, or less coordination time."],
                ["Deploy around your workflow", "Align device onboarding, engagement schedules, and review responsibilities with your care model."],
                ["Evaluate before scaling", "Review platform activity alongside your organization’s outcome data and staff feedback."],
              ].map(([title, text], index) => <article key={title} className="flex gap-5 py-7"><span className="pt-1 text-sm font-semibold text-[#4c4fcb]">0{index + 1}</span><div><h3 className="text-xl font-medium">{title}</h3><p className="mt-3 text-base leading-relaxed text-slate-600">{text}</p></div></article>)}
              <p className="pt-5 text-sm leading-relaxed text-slate-600">Clinical and financial outcomes depend on the care setting and implementation. Improvements in outcomes or costs are evaluation objectives, not guaranteed results.</p>
            </div>
          </div>
        </section>

        <section className="py-20 text-center lg:py-28"><div className={`${wrap} max-w-3xl`}><p className={kicker}>Let’s talk about value</p><h2 className={`${heading} mt-5`}>Better care starts with your organization’s priorities.</h2><p className="mt-6 text-lg text-slate-600">Tell us what you need to improve. We’ll build the evaluation around it.</p><Link href="/contact" className={`${action} mt-8`}>Talk to our team →</Link></div></section>
      </main>
      <SiteFooter />
    </div>
  )
}
