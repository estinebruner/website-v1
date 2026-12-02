import Link from "next/link"

export type EvidenceSetting = "overview" | "hospitals" | "senior-living" | "homecare"

const reminderSavingPerDay = 15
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
    intro: "The decks describe experience in Ohio care settings—not a demonstrated hospital readmission reduction. Use those findings to shape a focused evaluation of support after discharge.",
    application: "Translate the evidence into hospital measures",
    context: "Assess medication follow-through, coordination time, and 30-day unplanned care after discharge. The $15/day reminder comparison is not a hospital cost-saving estimate. Any avoided admission value needs your own outcomes, costs, and payment model.",
  },
  "senior-living": {
    title: "Less routine coordination. More room for personal care.",
    intro: "Ohio Living’s feedback highlights a potential medication-reminder saving and the value of prioritizing patient care. Treat it as a starting point for your community’s operating model.",
    application: "Build the community-level business case",
    context: "The illustrative $450 per patient over 30 days is gross potential reminder-service value—not net savings. Compare it with your existing service, subscription, onboarding, review time, and essential in-person care. Capacity released is not automatically a cash saving.",
  },
  homecare: {
    title: "Explore the value of support between home visits.",
    intro: "The customer deck includes feedback on medication reminders and support during isolated hours. Apply that learning to coordination and follow-through without replacing essential homecare.",
    application: "Value the time your team can actually use",
    context: "The $15/day comparison concerns two daily home-health-aide visits for reminders, not visits that also provide personal or clinical care. Evaluate any change only where safe and appropriate; include device review, follow-up, training, and service costs.",
  },
}

const quotes = {
  ohio: {
    text: "The medication reminders could save us around $15 a day compared to hiring a home health aide for two daily visits.",
    person: "Rebecca Kilkenney",
    role: "Social Work Manager, Ohio Living, Ohio, US",
    source: "Customer deck, slide 11 · testimonial excerpt",
  },
  lake: {
    text: "The system helps supplement the hours of the day when seniors may be isolated, which is a major benefit given the limited resources available for 24-hour care.",
    person: "Tim Rieder",
    role: "Social Work Manager, Lake County Council on Aging, Ohio, US",
    source: "Customer deck, slide 10 · testimonial excerpt",
  },
  hospital: {
    text: "It can also help us prioritise patient care better.",
    person: "Rebecca Kilkenney",
    role: "Social Work Manager, Ohio Living, Ohio, US",
    source: "Customer deck, slide 11 · care-setting feedback, not a hospital outcome",
  },
}

export default function DeckEvidence({ setting = "overview" }: { setting?: EvidenceSetting }) {
  const content = perspectives[setting]
  const testimonials = setting === "overview"
    ? [quotes.ohio, quotes.lake]
    : [setting === "hospitals" ? quotes.hospital : setting === "homecare" ? quotes.lake : quotes.ohio]
  const metrics = [
    {
      value: `$${reminderSavingPerDay}/day`,
      label: "Potential reminder-service saving per patient",
      detail: `Ohio Living testimonial comparison with two daily home-health-aide visits. Equivalent to $${monthlyOpportunity} over ${illustrativeMonthDays} days, before service and implementation costs.`,
      source: "Customer deck, slide 11; investor deck, slides 6–7",
    },
    {
      value: "80%",
      label: "Reported remembering medication on time",
      detail: "The customer deck says 80% of participants said they remembered to take their medications on time. This is not an 80% increase in adherence.",
      source: "Customer deck, slide 9",
    },
    {
      value: "73%",
      label: "Remembered to complete daily tasks",
      detail: "The customer deck reports that 73% of participants remembered their daily tasks. This is not a measured 73% improvement from baseline.",
      source: "Customer deck, slide 9",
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
              <h3 className="mt-4 text-lg font-semibold leading-snug">{metric.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{metric.detail}</p>
              <p className="mt-5 border-t border-indigo-100 pt-4 text-xs leading-relaxed text-slate-600">{metric.source}</p>
            </article>
          ))}
        </div>
        <details className="mt-6 rounded-lg border border-indigo-200 bg-white px-6">
          <summary className="flex min-h-12 cursor-pointer items-center py-3 text-sm font-semibold text-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600">
            Evidence context and limitations <span aria-hidden="true" className="ml-auto pl-4">+</span>
          </summary>
          <div className="space-y-3 border-t border-indigo-100 py-5 text-sm leading-relaxed text-slate-600">
            <p>Sources: Amethyst Care US customer deck, slides 9–11, and investor deck, slides 6–7. The investor deck describes an eight-week pilot across three Ohio sites. The supplied slides do not provide participant numbers, a control group, or full methods.</p>
            <p>The decks describe the figures differently: the investor deck calls the medication and daily-task figures improvements, while the customer deck describes participant proportions. We use the more cautious customer-deck wording. The $15/day figure is presented here as a potential comparison, consistent with the original testimonial—not verified net savings.</p>
            <p>These are company-supplied pilot findings and individual perspectives, not independently verified clinical evidence or proof of reduced readmissions. Results may not transfer to other care settings. No financial, clinical, or reimbursement outcome is guaranteed.</p>
          </div>
        </details>
        <div className="mt-10 rounded-xl bg-[#24264f] p-7 text-white lg:p-9">
          <h3 className="text-2xl font-medium">{content.application}</h3>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-slate-200">{content.context}</p>
          <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-white underline underline-offset-8 focus-visible:ring-2 focus-visible:ring-white">
            Discuss a setting-specific savings assessment <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={`mt-8 grid gap-5 ${testimonials.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {testimonials.map(testimonial => (
            <figure key={testimonial.person} className="min-w-0 rounded-xl border border-indigo-200 bg-white p-7 lg:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-800">Customer perspective</p>
              <blockquote className="mt-5 text-xl font-medium leading-relaxed text-indigo-950">“{testimonial.text}”</blockquote>
              <figcaption className="mt-7 border-t border-indigo-100 pt-5">
                <p className="text-base font-semibold">{testimonial.person}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{testimonial.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">{testimonial.source}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
