import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export const metadata: Metadata = {
  title: "How it works | Amethyst Care",
  description:
    "See how the Amethyst Care Companion voice device and care-team portal work together, and explore an illustrative conversation demo.",
}

const steps = [
  {
    title: "Your team sets up the support.",
    text: "Create a patient profile, assign the device, and schedule medication reminders, daily activities, appointments, and check-in questions in the portal. Your team chooses the timing and repeat interval.",
  },
  {
    title: "Patients respond by voice.",
    text: "Patients use their configured wake phrase, wait for the beep, and speak. They can enjoy light conversation, answer a feelings check-in, or respond “Yes” or “No” to a reminder. Unanswered reminders repeat after the configured snooze period.",
  },
  {
    title: "Your team reviews and follows up.",
    text: "The portal brings responses and reminder statuses together. Authorized staff review engagement and trends, check missed reminders, and decide when human follow-up is needed.",
  },
]

const messages = [
  { from: "device", text: "Good morning, Margaret. How are you feeling today?" },
  { from: "patient", text: "I'm doing well, thank you." },
  { from: "device", text: "I'm glad to hear that. It's time for your morning medication. Would you like me to remind you again after breakfast?" },
  { from: "patient", text: "Yes, in about 30 minutes." },
  { from: "device", text: "Of course. I'll remind you at 9:30. Is there anything else you'd like help with this morning?" },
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
              The Amethyst Care Companion pairs a voice device with a care-team
              portal. Your team plans the support, patients interact naturally,
              and their responses help inform your next step.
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

        <section aria-label="The device and portal" className="bg-slate-50 py-16 lg:py-20">
          <div className={`${wrap} grid gap-6 lg:grid-cols-2`}>
            <article className="min-w-0 overflow-hidden rounded-xl border border-indigo-100 bg-white">
              <div className="grid h-64 place-items-center bg-[radial-gradient(ellipse,#e6e8ff_0%,#ffffff_70%)]">
                <Image src="/amethyst-assets/device.png" alt="Amethyst Care Companion voice device" width={560} height={520} className="h-56 w-full object-contain mix-blend-multiply" />
              </div>
              <div className="p-7 lg:p-9">
                <p className={kicker}>For patients</p>
                <h2 className="mt-3 text-3xl font-medium">Simple, screen-free support.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Say the configured wake phrase, such as “Hey Dotti,” and wait
                  for the beep. Talk, listen, and answer reminders aloud. Say
                  “Stop” after the beep to end a conversation.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  A care professional helps with setup and checks that the patient
                  can hear, speak to, and use the device reliably.
                </p>
              </div>
            </article>
            <article className="min-w-0 overflow-hidden rounded-xl border border-indigo-100 bg-white">
              <div className="flex h-64 items-center overflow-hidden border-b border-indigo-100 bg-indigo-50 p-5">
                <Image src="/amethyst-assets/portal/analytics-overview.png" alt="Illustrative Amethyst Care portal analytics overview for care teams" width={1280} height={720} className="h-full w-full rounded-md object-cover object-top shadow-lg" />
              </div>
              <div className="p-7 lg:p-9">
                <p className={kicker}>For care organizations</p>
                <h2 className="mt-3 text-3xl font-medium">Plan support. Understand responses.</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Review pending, snoozed, completed, or missed interactions.
                  Clinic administrators can also explore conversations,
                  check-in answers, and engagement trends to inform follow-up.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Access depends on each staff member’s role and clinic. A
                  completed reminder records an answer—not confirmation that
                  medication was taken.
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
                This existing example shows the tone of a daily check-in and
                medication reminder. It is a scripted illustration, not a live
                chatbot or a connection to a patient’s device.
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                In use, your care team configures reminder timing and snooze
                intervals in the portal. The device repeats those instructions;
                it does not choose medicines, check doses, or give medical advice.
              </p>
              <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-indigo-800 underline underline-offset-8 focus-visible:ring-2 focus-visible:ring-indigo-600">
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
              <p>The device needs stable power and internet. It is silent from midnight to 6:00 a.m. local time, so reminders must be planned outside those hours. It is not suitable for people with hearing or speech impairments.</p>
              <p>Care teams must verify medication details and follow up missed medication reminders. The device, portal, and safety alerts are not an emergency service or a substitute for professional judgment. In an emergency, contact local emergency services.</p>
            </div>
          </div>
        </aside>
      </main>
      <SiteFooter />
    </div>
  )
}
