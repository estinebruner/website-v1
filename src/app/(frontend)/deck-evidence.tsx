import Link from "next/link"
import { contactHref, type CareSetting } from "./contact/options"

export type EvidenceSetting = "overview" | "hospitals" | "senior-living" | "homecare"

// Maps each evidence view to the contact form's "Care setting" option
export const contactSettingFor: Record<EvidenceSetting, CareSetting | undefined> = {
  overview: undefined,
  hospitals: "hospital",
  "senior-living": "senior-living",
  homecare: "homecare",
}

const reminderSavingPerHour = 7.5
const reminderSavingPerDay = 30
const illustrativeMonthDays = 30
const monthlyOpportunity = reminderSavingPerDay * illustrativeMonthDays

const perspectives = {
  overview: {
    title: "Early evidence. A practical case for better support.",
    intro: "Feedback from Ohio care organizations points to the value of daily reminders, connection, and more informed follow-up with the Amethyst Care Companion.",
    application: "Explore the opportunity in your setting",
    context: "Potential value includes time released from routine reminders, stronger care-plan follow-through, and better visibility between contacts. Validate the financial effect in your own workflow before scaling.",
  },
  hospitals: {
    title: "A starting point for the transition-home business case.",
    intro: "Early experience in Ohio care settings offers a starting point for evaluating support after discharge, including medication routines, patient connection, and more informed follow-up.",
    application: "Translate the evidence into hospital measures",
    context: "Assess medication follow-through, coordination time, and unplanned care during the 30 days after discharge. Potential medication-reminder savings of up to $7.50 per hour and up to $30 per patient per day are not a hospital cost-saving estimate. Use your own outcomes, costs, and payment model.",
  },
  "senior-living": {
    title: "Less routine coordination. More room for personal care.",
    intro: "Ohio Living’s feedback highlights a potential medication-reminder saving and the value of prioritizing patient care. Treat it as a starting point for your community’s operating model.",
    application: "Build the community-level business case",
    context: "Potential medication-reminder savings are up to $7.50 per hour and up to $30 per patient per day. That is up to $900 over 30 days before service and implementation costs. Compare this with your existing service and essential in-person care; time released is not automatically a cash saving.",
  },
  homecare: {
    title: "Explore the value of support between home visits.",
    intro: "Care-provider feedback highlights medication reminders and support during isolated hours. Apply that learning to coordination and follow-through without replacing essential homecare.",
    application: "Value the time your team can actually use",
    context: "Potential medication-reminder savings are up to $7.50 per hour and up to $30 per patient per day. This comparison applies only to reminder support, not visits that also provide personal or clinical care. Include review, follow-up, training, and service costs.",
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
      unit: `UP TO $${reminderSavingPerDay}/DAY PER PATIENT`,
      label: "Potential medication-reminder savings",
      detail: `Up to $${reminderSavingPerHour.toFixed(2)} per hour and up to $${reminderSavingPerDay} per patient per day for medication reminders. That is up to $${monthlyOpportunity} over ${illustrativeMonthDays} days, before service and implementation costs.`,
    },
    {
      value: "80%",
      unit: "OF PARTICIPANTS",
      label: "Self-reported improved medication adherence",
      detail: "80% of participants self-reported that the Amethyst Care Companion improved their ability to remember medication on time.",
    },
    {
      value: "73%",
      unit: "OF PARTICIPANTS",
      label: "Perceived improved daily-task completion",
      detail: "73% of participants felt that using the Amethyst Care Companion improved their ability to remember and complete daily tasks.",
    },
  ]

  return (
    <section aria-label="Pilot evidence and customer perspectives" className="border-y border-indigo-100 bg-[#f1f3ff] py-20 lg:py-24">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1200px]">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Potential savings & pilot feedback</p>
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
            Evidence context and limitations <span aria-hidden="true" className="ml-auto pl-4">+</span>
          </summary>
          <div className="space-y-3 border-t border-indigo-100 py-5 text-sm leading-relaxed text-slate-600">
            <p>Amethyst Care reports an eight-week pilot across three Ohio sites. The percentages describe participants who perceived improvements as a result of using the Amethyst Care Companion—not the size of an objectively measured improvement. Participant numbers, a control group, and full methods are not provided in the supporting material.</p>
            <p>The figures of up to $7.50 per hour and up to $30 per patient per day are a potential medication-reminder service comparison from Ohio Living feedback, not verified net savings. Actual value depends on the care required, local staffing costs, and the full cost of deployment.</p>
            <p>These are company-supplied pilot findings and individual perspectives, not independently verified clinical evidence or proof of reduced readmissions. Results may not transfer to other care settings. No financial, clinical, or reimbursement outcome is guaranteed.</p>
          </div>
        </details>
        <div className="mt-10 rounded-xl bg-[#24264f] p-7 text-white lg:p-9">
          <h3 className="text-2xl font-medium">{content.application}</h3>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-slate-200">{content.context}</p>
          <Link href={contactHref({ inquiry: "business-case", setting: contactSettingFor[setting] })} className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-white underline underline-offset-8 focus-visible:ring-2 focus-visible:ring-white">
            Discuss a setting-specific savings assessment <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={`mt-8 grid gap-5 ${testimonials.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {testimonials.map(testimonial => (
            <figure key={testimonial.person} className="min-w-0 rounded-xl border border-indigo-200 bg-white p-7 lg:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Customer perspective · excerpt</p>
              <blockquote className="mt-5 text-xl font-medium leading-relaxed text-indigo-950">“{testimonial.text}”</blockquote>
              <figcaption className="mt-7 border-t border-indigo-100 pt-5">
                <p className="text-base font-semibold">{testimonial.person}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{testimonial.role}</p>
                {setting === "hospitals" && <p className="mt-3 text-sm leading-relaxed text-slate-600">Feedback from a senior-living care setting; not a hospital outcome.</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
