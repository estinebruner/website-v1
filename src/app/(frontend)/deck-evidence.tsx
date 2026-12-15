import Link from "next/link"
import { contactHref } from "./contact/options"

export type EvidenceSetting = "overview" | "hospitals" | "senior-living" | "homecare"

const reminderSavingPerHour = 7.5
const reminderSavingPerDay = 30
const illustrativeMonthDays = 30
const monthlyOpportunity = reminderSavingPerDay * illustrativeMonthDays

const perspectives = {
  overview: {
    person: "person",
    title: "What changes when people get daily support.",
    intro: "In our Ohio pilots, older adults said the Amethyst Care Companion helped them remember their medications, keep up with daily tasks, and feel more connected.",
    application: "What could this mean for you?",
    context: "Every organization is different. We’ll help you estimate the time and money you could save, using your own numbers.",
  },
  hospitals: {
    person: "patient",
    title: "The daily habits that keep patients well at home.",
    intro: "In our Ohio pilots, older adults said the Companion helped them take medications on time and keep up with daily tasks. Those are the same habits that help patients stay well after discharge.",
    application: "Build your readmissions case",
    context: "We’ll help you track medications, follow-up appointments, and readmissions in the 30 days after discharge, using your own patient data and costs. The reminder savings above come from senior living, not hospitals.",
  },
  "senior-living": {
    person: "resident",
    title: "More time for the care only people can give.",
    intro: "Feedback from Ohio Living points to potential savings on medication reminders, and more time for staff to focus on residents.",
    application: "Build the case for your community",
    context: "Medication reminders alone could save up to $30 per resident per day, or up to $900 a month, before service and setup costs. We’ll help you compare that with what reminders cost you today. Time saved isn’t always money saved, so we’ll look at both.",
  },
  homecare: {
    person: "client",
    title: "Support for clients when your team isn’t there.",
    intro: "Care providers told us medication reminders and company during long hours alone were especially helpful for their clients.",
    application: "See what it’s worth to your team",
    context: "Savings of up to $30 per client per day apply to medication reminders only, not visits that include personal or clinical care. We’ll help you work out your real number, including setup, training, and review time.",
  },
}

const quotes = {
  ohio: {
    text: "It can also help us prioritise patient care better. The system could potentially help detect and respond to care issues earlier, especially since independent living residents without aid services may go weeks with undetected issues.",
    person: "Rebecca Kilkenney",
    role: "Social Work Manager, Ohio Living, Ohio, US",
  },
  lake: {
    text: "The data from the Amethyst care portal goes a long way in fulfilling our mission to maintain the best quality of life for seniors in their homes. The portal provides another resource for the team to refer to, potentially helping isolated seniors stay in their homes longer.",
    person: "Tim Rieder",
    role: "Social Work Manager, Lake County Council on Aging, Ohio, US",
  },
  hospital: {
    text: "The device can help us monitor residents' holistic well-being without requiring physical visits or phone calls, saving time.",
    person: "Rebecca Kilkenney",
    role: "Social Work Manager, Ohio Living, Ohio, US",
  },
}

export default function DeckEvidence({ setting = "overview" }: { setting?: EvidenceSetting }) {
  const content = perspectives[setting]
  const testimonials = setting === "overview"
    ? [quotes.ohio, quotes.lake]
    : [setting === "hospitals" ? quotes.hospital : setting === "homecare" ? quotes.lake : quotes.ohio]
  const metrics = [
    {
      value: `$${reminderSavingPerHour.toFixed(2)}/hour`,
      unit: `UP TO $${reminderSavingPerDay}/DAY PER ${content.person.toUpperCase()}`,
      label: "Potential savings on medication reminders",
      detail: `Up to $${reminderSavingPerHour.toFixed(2)} per hour, or up to $${reminderSavingPerDay} per ${content.person} per day, based on feedback from Ohio Living. That’s up to $${monthlyOpportunity} over ${illustrativeMonthDays} days, before service and setup costs.`,
    },
    {
      value: "80%",
      unit: "OF PARTICIPANTS",
      label: "Remembered their medications on time",
      detail: "80% of participants said the Companion helped them remember to take their medications on time.",
    },
    {
      value: "73%",
      unit: "OF PARTICIPANTS",
      label: "Kept up with daily tasks",
      detail: "73% said it helped them remember and complete their daily tasks.",
    },
  ]

  return (
    <section aria-label="Pilot results and partner feedback" className="border-y border-indigo-100 bg-[#f1f3ff] py-20 lg:py-24">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1200px]">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Pilot results</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight lg:text-5xl">{content.title}</h2>
          </div>
          <p className="self-end text-lg leading-relaxed text-slate-700">{content.intro}</p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {metrics.map(metric => (
            <article key={metric.label} className="min-w-0 rounded-xl border border-indigo-200 bg-white p-7">
              <p className="text-4xl font-medium tracking-tight text-indigo-800">{metric.value}</p>
              <p className="mt-2 text-sm font-bold tracking-widest text-indigo-800">{metric.unit}</p>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{metric.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{metric.detail}</p>
            </article>
          ))}
        </div>
        <details className="mt-6 rounded-lg border border-indigo-200 bg-white px-6">
          <summary className="flex min-h-12 cursor-pointer items-center py-3 text-sm font-semibold text-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600">
            About these results <span aria-hidden="true" className="ml-auto pl-4">+</span>
          </summary>
          <div className="space-y-3 border-t border-indigo-100 py-5 text-sm leading-relaxed text-slate-600">
            <p>These results come from an eight-week pilot across three sites in Ohio. The percentages are what participants told us, not clinical measurements, and the pilot was small.</p>
            <p>The savings figures come from Ohio Living’s feedback on medication reminders. They’re estimates, not proven savings, and depend on your staffing costs and setup.</p>
            <p>These are early findings, not proof of fewer readmissions. Results may be different in your setting, and we can’t guarantee a clinical or financial result, so we’ll measure it with you.</p>
          </div>
        </details>
        <div className="mt-10 rounded-xl bg-[#24264f] p-7 text-white lg:p-9">
          <h3 className="text-2xl font-medium">{content.application}</h3>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-slate-200">{content.context}</p>
          <Link href={contactHref({ inquiry: "business-case" })} className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-white underline underline-offset-8 focus-visible:ring-2 focus-visible:ring-white">
            Get a savings estimate for your organization <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={`mt-8 grid gap-5 ${testimonials.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {testimonials.map(testimonial => (
            <figure key={testimonial.person} className="min-w-0 rounded-xl border border-indigo-200 bg-white p-7 lg:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">What our partners say</p>
              <blockquote className="mt-5 text-xl font-medium leading-relaxed text-indigo-950">“{testimonial.text}”</blockquote>
              <figcaption className="mt-7 border-t border-indigo-100 pt-5">
                <p className="text-base font-semibold">{testimonial.person}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{testimonial.role}</p>
                {setting === "hospitals" && <p className="mt-3 text-sm leading-relaxed text-slate-600">Feedback from a senior living partner, not a hospital.</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
