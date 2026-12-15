import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../contact/options"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export const metadata: Metadata = {
  title: "How it works | Amethyst Care",
  description:
    "See how the Amethyst Care AI Voice Companion supports patients and helps care teams turn everyday engagement into more informed decisions.",
}

const steps = [
  {
    title: "Your team shapes the support.",
    text: "Care teams identify the routines, reminders, and check-ins that matter for each patient and their care plan.",
  },
  {
    title: "Patients interact using only their voice.",
    text: "The AI Voice Companion makes everyday support accessible without a screen. Patients can talk naturally, respond to prompts, and engage with reminders and check-ins by voice.",
  },
  {
    title: "Your team reviews insights.",
    text: "Everyday engagement can reveal useful patterns over time. In the care portal, teams can see completed and missed reminders, responses to check-ins, and changes in routine, giving insight into patients’ health between visits. This could help teams make better-informed decisions and decide when personal follow-up may help.",
  },
]

const messages = [
  { from: "companion", text: "Good morning, Margaret. How are you feeling today?" },
  { from: "patient", text: "I'm doing well, thank you." },
  { from: "companion", text: "I'm glad to hear that. Would you like some help with your morning routine?" },
  { from: "patient", text: "Yes, please remind me what I have planned." },
  { from: "companion", text: "Of course. Let's take it one step at a time." },
]

const wrap = "mx-auto w-[calc(100%-40px)] max-w-[1200px]"
const kicker = "text-xs font-bold uppercase tracking-[0.16em] text-indigo-800"
const heading = "text-3xl font-medium leading-tight tracking-tight lg:text-5xl"

export default function HowItWorksPage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#191c36]">
      <SiteHeader />
      <main>
        <section className="border-b border-indigo-100 bg-gradient-to-br from-white to-indigo-50 pb-16 pt-36 lg:pb-20 lg:pt-44">
          <div className={wrap}>
            <p className={kicker}>How it works</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[1.08] tracking-tight lg:text-6xl">
              Everyday support for patients.<br />
              <span className="text-indigo-700">A connected view for care teams.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
              The Amethyst Care AI Voice Companion gives patients an accessible
              way to engage with everyday support. Their interactions can help
              care teams see patterns, understand changing needs, and make more
              informed decisions.
            </p>
            <a href="#conversation-demo" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-md bg-indigo-700 px-6 text-sm font-semibold text-white hover:bg-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4">
              See the conversation demo <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="workflow-heading" className="py-16 lg:py-24">
          <div className={wrap}>
            <p className={kicker}>One connected workflow</p>
            <h2 id="workflow-heading" className={`${heading} mt-4`}>Set up. Connect. Follow up.</h2>
            <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-10">
              {steps.map((step, index) => (
                <article key={step.title} className="min-w-0 border-t border-indigo-200 pt-6">
                  <span className="text-sm font-semibold text-indigo-700">0{index + 1}</span>
                  <h3 className="mt-5 text-2xl font-medium">{step.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="The patient and care-team experience" className="bg-slate-50 py-16 lg:py-20">
          <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
            <article className="min-w-0 overflow-hidden rounded-xl border border-indigo-100 bg-white">
              <div className="grid h-64 place-items-center bg-[radial-gradient(ellipse,#e6e8ff_0%,#ffffff_70%)]">
                <div className="flex flex-col items-center" aria-hidden="true">
                  <div className="flex h-28 items-center gap-2">
                    {[32, 56, 88, 64, 104, 72, 44].map((height, index) => (
                      <span
                        className="w-2 rounded-full bg-indigo-600"
                        key={`${height}-${index}`}
                        style={{ height }}
                      />
                    ))}
                  </div>
                  <span className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">Voice only · No screen required</span>
                </div>
              </div>
              <div className="p-7 lg:p-9">
                <p className={kicker}>For patients</p>
                <h2 className="mt-3 text-3xl font-medium">Simple, screen-free support.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Patients interact with the Companion using only their voice.
                  They can have a conversation, hear helpful prompts, and respond
                  to reminders and check-ins without navigating a screen.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  The experience is introduced around the patient&apos;s needs,
                  preferences, and ability to use voice independently.
                </p>
              </div>
            </article>
            <article className="min-w-0 overflow-hidden rounded-xl border border-indigo-100 bg-white">
              <div className="flex h-64 items-center overflow-hidden border-b border-indigo-100 bg-indigo-50 p-5">
                <Image src="/amethyst-assets/portal/analytics-overview.png" alt="Illustrative Amethyst Care portal analytics overview for care teams" width={1280} height={720} className="h-full w-full rounded-md object-cover object-top shadow-lg" />
              </div>
              <div className="p-7 lg:p-9">
                <p className={kicker}>For care organizations</p>
                <h2 className="mt-3 text-3xl font-medium">Turn engagement into informed decisions.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  The care portal shows how each patient is doing between
                  visits: completed and missed reminders, responses to
                  well-being check-ins, and changes in routine over time. This
                  helps teams build a more connected understanding of each
                  patient&apos;s changing support needs.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  This insight into each patient&apos;s health between visits
                  could help teams make better-informed decisions, focus
                  personal follow-up where it may have the greatest value, and
                  support improved health outcomes. It supports professional
                  judgment and does not diagnose any condition.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="conversation-demo" aria-labelledby="demo-heading" className="scroll-mt-8 py-16 lg:py-24">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-2 lg:gap-20`}>
            <div className="min-w-0 lg:pt-8">
              <p className={kicker}>Conversation demo</p>
              <h2 id="demo-heading" className={`${heading} mt-4`}>A conversation that feels natural.</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                This example illustrates the warm, straightforward tone of an
                everyday patient interaction. It is scripted and is not
                connected to a real patient.
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                The Companion is designed to support agreed routines and care
                priorities. It does not make clinical decisions or provide
                medical advice.
              </p>
              <Link href={contactHref({ inquiry: "demo" })} className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-indigo-800 underline underline-offset-8 focus-visible:ring-2 focus-visible:ring-indigo-600">
                Arrange a live demonstration <span aria-hidden="true" className="ml-3">→</span>
              </Link>
            </div>
            <div role="region" aria-label="Illustrative AI companion conversation" className="min-w-0 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-xl">
              <div className="flex items-center gap-3 border-b border-indigo-100 p-5">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-indigo-700 font-semibold text-white">A</span>
                <div>
                  <p className="text-sm font-semibold">Amethyst Care Companion</p>
                  <p className="mt-1 text-xs text-slate-600">Scripted preview · not live</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 bg-slate-50 p-5 lg:p-6">
                <p className="text-center text-xs text-slate-600">Example · 9:00 AM</p>
                {messages.map((message, index) => (
                  <div key={index} className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed ${message.from === "patient" ? "self-end bg-indigo-700 text-white" : "self-start border border-indigo-100 bg-white text-slate-700"}`}>
                    <span className="sr-only">{message.from === "patient" ? "Patient" : "Amethyst Care Companion"}: </span>
                    {message.text}
                  </div>
                ))}
              </div>
              <p className="border-t border-indigo-100 p-5 text-sm leading-relaxed text-slate-600">
                Demonstration only. No messages are sent, no reminders are set,
                and no patient data is connected.
              </p>
            </div>
          </div>
        </section>

        <aside aria-labelledby="safe-use-heading" className="border-t border-indigo-100 bg-indigo-50 py-10">
          <div className={`${wrap} grid gap-5 lg:grid-cols-[.65fr_1.35fr] lg:gap-16`}>
            <h2 id="safe-use-heading" className="text-2xl font-medium">Designed to support care.<br />Not replace it.</h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              <p>The AI Voice Companion requires reliable connectivity and is intended for patients who can interact independently by voice. Care teams should confirm that it is appropriate for each person and care setting.</p>
              <p>The Companion and care-team insights are not an emergency service or a substitute for professional judgment. Care teams remain responsible for clinical decisions and personal follow-up. In an emergency, contact local emergency services.</p>
            </div>
          </div>
        </aside>
      </main>
      <SiteFooter />
    </div>
  )
}
