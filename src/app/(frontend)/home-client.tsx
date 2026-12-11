"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import SiteFooter from "./site-footer"
import SiteHeader from "./site-header"
import DeckEvidence from "./deck-evidence"

const customers = [
  { name: "Hospitals & hospital at home", href: "/solutions/hospitals", title: "Support fewer avoidable readmissions.", text: "Strengthen discharge follow-through and recovery at home while addressing costs, loneliness, and isolation.", measure: "Evaluate: readmissions, care costs, and patient connection" },
  { name: "Independent & assisted living", href: "/solutions/senior-living", title: "Deliver more value across your community.", text: "Support patient independence and consistent care delivery without scaling routine workload at the same rate.", measure: "Evaluate: patient engagement and staff time" },
  { name: "Homecare", href: "/solutions/homecare", title: "Make every visit more informed.", text: "Give coordinators visibility between visits so teams can focus follow-up where it matters most.", measure: "Evaluate: care-plan follow-through and coordination time" },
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
  { name: "Network overview", file: "analytics-overview.png", description: "Bring engagement and device activity into one operational view across your care network." },
  { name: "Engagement", file: "engagement-comparison.png", description: "Compare completed and missed interactions to inform where your team follows up." },
  { name: "Schedules", file: "schedule-insights.png", description: "Review schedule activity and routine follow-through alongside your care workflows." },
  { name: "Patient trends", file: "resident-trends.png", description: "Explore engagement patterns to support consistent delivery across communities." },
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
  return <Image src={src} alt={alt} width={1280} height={900} priority={priority} className={className} onError={() => setFailed(true)} />
}

function HeroAnimation() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncPlayback = () => {
      const video = videoRef.current
      if (!video) return
      if (reducedMotion.matches) {
        video.pause()
        setIsPlaying(false)
      } else {
        void video.play().catch(() => setIsPlaying(false))
      }
    }

    syncPlayback()
    reducedMotion.addEventListener("change", syncPlayback)
    return () => reducedMotion.removeEventListener("change", syncPlayback)
  }, [])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play().catch(() => setIsPlaying(false))
    } else {
      video.pause()
    }
  }

  return (
    <div className="relative w-full">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="/amethyst-assets/homepage-companion-loop-poster.webp"
        preload="metadata"
        aria-label="Animated demonstration of the Amethyst Care Companion voice interface"
        className="h-72 w-full object-contain md:h-80"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/amethyst-assets/homepage-companion-loop.mp4" type="video/mp4" />
        Your browser does not support the Amethyst Care Companion animation.
      </video>
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause Companion animation" : "Play Companion animation"}
        className="absolute bottom-3 right-3 grid min-h-11 min-w-11 place-items-center rounded-full border border-indigo-100 bg-white/90 text-[#373a94] shadow-sm backdrop-blur transition hover:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
      >
        {isPlaying ? (
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor"><path d="M3 2h3v12H3zM10 2h3v12h-3z" /></svg>
        ) : (
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor"><path d="m4 2 10 6-10 6z" /></svg>
        )}
      </button>
    </div>
  )
}

function CloseGapIcon({ kind }: { kind: "follow-up" | "time" | "measure" }) {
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
                Better outcomes.<br /><span className="text-[#4c4fcb]">Beyond the<br className="hidden lg:block" /> point of care.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600">
                We enable value-based care by connecting everyday engagement to
                better-informed decisions. Help your organization address avoidable
                readmissions, strengthen care-plan follow-through, and extend team capacity.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link className={action} href="/contact">Discuss your care priorities <span aria-hidden="true">→</span></Link>
                <Link className="inline-flex min-h-11 items-center text-sm font-semibold text-[#373a94] focus-visible:ring-2" href="/case-studies">Explore our approach ↗</Link>
              </div>
              <p className="mt-8 border-t border-indigo-100 pt-5 text-sm text-slate-600">For health systems, senior living, and care organizations.</p>
            </div>
            <div className="relative min-w-0">
              <div className="rounded-xl border border-indigo-100 bg-white p-5 shadow-[0_24px_70px_-30px_#6066a0] md:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs font-semibold text-slate-600">
                  <span>AMETHYST CARE COMPANION</span><span className="text-[#4447b2]">DEVICE + PLATFORM</span>
                </div>
                <div className="relative grid min-h-72 place-items-center bg-[radial-gradient(ellipse,#e6e8ff_0%,#ffffff_68%)] md:min-h-80">
                  <HeroAnimation />
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-center text-xs font-semibold text-slate-600">
                  <span>Engage</span><span>Understand</span><span>Inform action</span>
                </div>
              </div>
              <div className="relative ml-8 mt-[-12px] rounded-lg border border-indigo-100 bg-[#24264f] p-5 text-white shadow-xl md:ml-16">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-100">From interaction to insight</p>
                <p className="mt-2 text-base">A connected view of care between visits.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-100 py-9">
          <div className={wrap}>
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-600">Our care, research & innovation ecosystem</p>
            <div className="mt-7 grid grid-cols-3 items-center gap-7 lg:grid-cols-6 lg:gap-12">
              {partners.map(([file, name]) => <ProductImage key={name} src={`/amethyst-assets/partners/${file}`} alt={name} className="h-14 w-full object-contain" />)}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className={wrap}>
            <div className="grid gap-7 lg:grid-cols-2 lg:gap-20">
              <div><p className={kicker}>The value of staying connected</p><h2 className={`${heading} mt-4`}>Close the gap between care delivered and care followed.</h2></div>
              <p className="self-end text-lg leading-relaxed text-slate-600">Outcomes are shaped by what happens between appointments, hospital contacts, and home visits. Amethyst Care gives organizations a scalable way to reinforce care routines and understand engagement—so human expertise can go further.</p>
            </div>
            <div className="mt-14 grid divide-y divide-indigo-100 border-y border-indigo-100 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {[
                ["01", "Support discharge follow-up", "Help patients follow recovery routines after leaving hospital, with the goal of preventing avoidable returns.", "follow-up"],
                ["02", "Give care teams more time", "Provide consistent everyday support so your team can focus personal follow-up where it matters most.", "time"],
                ["03", "Measure what improves", "Compare engagement with your own care and operational measures to understand the value.", "measure"],
              ].map(([number, title, text, icon]) => (
                <article key={number} className="px-4 py-9 first:pl-0 lg:px-8">
                  <div className="flex items-center justify-between gap-4">
                    <CloseGapIcon kind={icon as "follow-up" | "time" | "measure"} />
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
              <p className="mt-6 text-base leading-relaxed text-slate-300">A simple voice device supports daily routines. The care-team platform brings engagement patterns together—helping your organization see where follow-up may be needed.</p>
              <ul className="mt-7 space-y-4 text-sm text-slate-200">
                {["Review activity across sites and care populations", "Identify gaps in scheduled engagement", "Bring evidence to operational reviews"].map(text => <li key={text} className="flex gap-3"><span aria-hidden="true" className="text-indigo-200">✓</span>{text}</li>)}
              </ul>
              <Link href="/chatbot-demo" className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-indigo-300 underline-offset-8 focus-visible:ring-2">Explore the conversation preview →</Link>
            </div>
            <div className="min-w-0">
              <div role="tablist" aria-label="Care platform views" className="mb-5 flex flex-wrap gap-2">
                {views.map((item, index) => <button key={item.name} role="tab" aria-selected={view === index} aria-controls="platform-panel" id={`platform-tab-${index}`} onClick={() => setView(index)} className={`min-h-11 rounded-md border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-white ${view === index ? "border-indigo-100 bg-indigo-100 text-[#24264f]" : "border-indigo-300/40 text-slate-200 hover:bg-indigo-900"}`}>{item.name}</button>)}
              </div>
              <div id="platform-panel" role="tabpanel" aria-labelledby={`platform-tab-${view}`} className="overflow-hidden rounded-lg bg-white text-slate-800 shadow-2xl">
                <div className="border-b border-slate-200 bg-slate-100 px-5 py-3 text-xs font-semibold text-slate-600">AMETHYST CARE / {views[view].name}</div>
                <ProductImage src={`/amethyst-assets/portal/${views[view].file}`} alt={`${views[view].name} in the Amethyst Care platform`} className="aspect-video w-full object-cover object-top" />
                <p className="border-t border-slate-100 p-5 text-sm leading-relaxed text-slate-600">{views[view].description}</p>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-300">Platform screens shown for illustration. Engagement insight complements professional judgment; it is not an emergency monitoring service.</p>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-24`}>
            <div><p className={kicker}>Start with the business case</p><h2 className={`${heading} mt-5`}>Define success before you deploy.</h2><p className="mt-6 text-lg leading-relaxed text-slate-600">A focused 90-day pilot gives your leadership team a practical framework to evaluate adoption, workflow fit, and the potential for clinical and operational value.</p><Link href="/contact" className={`${action} mt-8`}>Build your evaluation plan →</Link></div>
            <div className="divide-y divide-indigo-100 border-y border-indigo-100">
              {[
                ["Agree the outcome", "Choose the patient group, record your starting measures, and define goals such as fewer readmissions, stronger follow-through, or less coordination time."],
                ["Deploy around your workflow", "Align device onboarding, engagement schedules, and review responsibilities with your care model."],
                ["Evaluate before scaling", "Review platform activity alongside your organization’s outcome data and staff feedback."],
              ].map(([title, text], index) => <article key={title} className="flex gap-5 py-7"><span className="pt-1 text-sm font-semibold text-[#4c4fcb]">0{index + 1}</span><div><h3 className="text-xl font-medium">{title}</h3><p className="mt-3 text-base leading-relaxed text-slate-600">{text}</p></div></article>)}
              <p className="pt-5 text-sm leading-relaxed text-slate-600">Clinical and financial outcomes depend on the care setting and implementation. Reduction in readmissions or costs is an evaluation objective, not a guaranteed result.</p>
            </div>
          </div>
        </section>

        <section className="py-20 text-center lg:py-28"><div className={`${wrap} max-w-3xl`}><p className={kicker}>Let’s talk about value</p><h2 className={`${heading} mt-5`}>Better care starts with your organization’s priorities.</h2><p className="mt-6 text-lg text-slate-600">Tell us what you need to improve. We’ll build the evaluation around it.</p><Link href="/contact" className={`${action} mt-8`}>Talk to our team →</Link></div></section>
      </main>
      <SiteFooter />
    </div>
  )
}
