import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../contact/options"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export const metadata: Metadata = {
  title: "How it works | Amethyst Care",
  description:
    "See how the Amethyst Care voice companion helps older adults with daily routines at home and shows care teams who needs help.",
}

const steps = [
  {
    title: "Your team sets it up.",
    text: "Choose the reminders and check-ins each person needs, based on their care plan.",
  },
  {
    title: "People just talk to it.",
    text: "No screen and no buttons. People talk naturally and answer reminders and check-ins using their voice.",
  },
  {
    title: "Your team sees who needs help.",
    text: "A simple dashboard shows who’s on track, who missed a reminder, and who might need a call.",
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
              A friendly voice at home.<br />
              <span className="text-indigo-700">A clear view for your team.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
              The Amethyst Care Companion helps older adults with medications,
              meals, and daily routines, using just their voice. Your team can see
              how everyone is doing and who needs a call.
            </p>
            <a href="#conversation-demo" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-md bg-indigo-700 px-6 text-sm font-semibold text-white hover:bg-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4">
              See a sample conversation <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section aria-labelledby="workflow-heading" className="py-16 lg:py-24">
          <div className={wrap}>
            <p className={kicker}>Three simple steps</p>
            <h2 id="workflow-heading" className={`${heading} mt-4`}>Set up. Talk. Follow up.</h2>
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

        <section aria-label="The experience for older adults and care teams" className="bg-slate-50 py-16 lg:py-20">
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
                <p className={kicker}>For older adults</p>
                <h2 className="mt-3 text-3xl font-medium">No screen. No learning curve.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  People use the Companion with their voice. They can chat, hear
                  reminders, and answer check-ins, with no screen or app needed.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  We set it up around each person&apos;s needs and preferences, and
                  make sure they&apos;re comfortable using it.
                </p>
              </div>
            </article>
            <article className="min-w-0 overflow-hidden rounded-xl border border-indigo-100 bg-white">
              <div className="flex h-64 items-center overflow-hidden border-b border-indigo-100 bg-indigo-50 p-5">
                <Image src="/amethyst-assets/portal/analytics-overview.png" alt="Example of the Amethyst Care dashboard for care teams" width={1280} height={720} className="h-full w-full rounded-md object-cover object-top shadow-lg" />
              </div>
              <div className="p-7 lg:p-9">
                <p className={kicker}>For care teams</p>
                <h2 className="mt-3 text-3xl font-medium">See who needs help.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Your team can see how each person is doing over time: their
                  routines, missed reminders, and changes in how often they talk
                  to the Companion.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  It supports your team&apos;s judgment and helps them spend their
                  time where it matters most.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="conversation-demo" aria-labelledby="demo-heading" className="scroll-mt-8 py-16 lg:py-24">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-2 lg:gap-20`}>
            <div className="min-w-0 lg:pt-8">
              <p className={kicker}>Sample conversation</p>
              <h2 id="demo-heading" className={`${heading} mt-4`}>A warm, natural conversation.</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Here&apos;s an example of an everyday morning check-in. It&apos;s a
                scripted example, not a real person.
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                The Companion helps with the routines your team has set up. It
                doesn&apos;t make medical decisions or give medical advice.
              </p>
              <Link href={contactHref({ inquiry: "demo" })} className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-indigo-800 underline underline-offset-8 focus-visible:ring-2 focus-visible:ring-indigo-600">
                Arrange a live demonstration <span aria-hidden="true" className="ml-3">→</span>
              </Link>
            </div>
            <div role="region" aria-label="Sample conversation with the Amethyst Care Companion" className="min-w-0 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-xl">
              <div className="flex items-center gap-3 border-b border-indigo-100 p-5">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-indigo-700 font-semibold text-white">A</span>
                <div>
                  <p className="text-sm font-semibold">Amethyst Care Companion</p>
                  <p className="mt-1 text-xs text-slate-600">Sample conversation · not live</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 bg-slate-50 p-5 lg:p-6">
                <p className="text-center text-xs text-slate-600">Example · 9:00 AM</p>
                {messages.map((message, index) => (
                  <div key={index} className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed ${message.from === "patient" ? "self-end bg-indigo-700 text-white" : "self-start border border-indigo-100 bg-white text-slate-700"}`}>
                    <span className="sr-only">{message.from === "patient" ? "Margaret" : "Amethyst Care Companion"}: </span>
                    {message.text}
                  </div>
                ))}
              </div>
              <p className="border-t border-indigo-100 p-5 text-sm leading-relaxed text-slate-600">
                Example only. No messages are sent and no personal data is
                used.
              </p>
            </div>
          </div>
        </section>

        <aside aria-labelledby="safe-use-heading" className="border-t border-indigo-100 bg-indigo-50 py-10">
          <div className={`${wrap} grid gap-5 lg:grid-cols-[.65fr_1.35fr] lg:gap-16`}>
            <h2 id="safe-use-heading" className="text-2xl font-medium">Here to support care.<br />Not replace it.</h2>
            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              <p>The Companion needs a reliable internet connection and works best for people who can talk to it on their own. Your team should check that it’s a good fit for each person.</p>
              <p>It isn’t an emergency service and doesn’t replace clinical judgment. Your team stays in charge of care decisions and follow-up. In an emergency, call 911 or your local emergency number.</p>
            </div>
          </div>
        </aside>
      </main>
      <SiteFooter />
    </div>
  )
}
