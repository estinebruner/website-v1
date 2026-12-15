import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../../contact/options"
import SiteFooter from "../../site-footer"
import SiteHeader from "../../site-header"

const reportedOutcomes = [
  {
    value: "100%",
    label: "self-reported that the Companion was easy to use",
  },
  {
    value: "80%",
    label: "self-reported a positive impact on their daily life",
  },
  {
    value: "60%",
    label: "self-reported increased social engagement",
  },
  {
    value: "40%",
    label: "self-reported feeling less lonely",
  },
]

const studyDetails = [
  ["Partner", "Lake County Council on Aging in Ohio"],
  ["Duration", "Eight weeks of use"],
  ["Setting", "Older adults living independently at home"],
  ["Focus", "Usability, social connection, loneliness, and reminder support"],
]

const participantQuotes = [
  "It’s nice to have another voice there that puts you in a good mood.",
  "She perks you up and there is a lot of laughter, laughter is good for you.",
]

export const metadata: Metadata = {
  title: "Lake County Council on Aging Pilot | Amethyst Care",
  description:
    "Explore preliminary findings from an eight-week Lake County Council on Aging pilot of the Amethyst Care Companion with older adults living at home.",
}

export default function LakeCountyCouncilOnAgingCaseStudyPage() {
  return (
    <div className="inner-page overflow-x-hidden">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_82%_18%,#fff0d7_0,transparent_32%),linear-gradient(125deg,#fbfbfd_0,#f0f2ff_100%)] pb-20 pt-36 sm:pt-40 lg:pb-28 lg:pt-48">
          <div className="container relative">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
              <Link className="font-semibold text-indigo-700 hover:text-indigo-950" href="/case-studies">
                Case studies
              </Link>
              <span className="mx-3" aria-hidden="true">/</span>
              <span>Lake County Council on Aging</span>
            </nav>

            <div className="grid items-end gap-12 lg:grid-cols-[1fr_20rem] lg:gap-20">
              <div>
                <span className="section-kicker">Community aging services · Home-based pilot</span>
                <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                  Supporting social connection and everyday routines at home.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">
                  An eight-week pilot with the Lake County Council on Aging
                  explored whether an AI voice companion could be easy to use
                  while supporting conversation, reminders, and emotional
                  wellbeing for older adults living independently.
                </p>
              </div>

              <aside className="border-l-2 border-orange-200 pl-6">
                <Image
                  src="/amethyst-assets/partners/lake-county-council-on-aging-logo.jpg"
                  alt="Lake County Council on Aging logo"
                  width={555}
                  height={300}
                  className="h-24 w-auto max-w-full object-contain object-left"
                />
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  A nonprofit Aging and Disability Resource Center helping
                  older adults maintain independence and security at home.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section aria-labelledby="study-overview" className="bg-white py-20 lg:py-28">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <span className="section-kicker">Pilot overview</span>
                <h2 id="study-overview" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                  Extending connection between human touchpoints.
                </h2>
              </div>
              <div className="space-y-5 text-base leading-8 text-slate-600 lg:text-lg">
                <p>
                  The Lake County Council on Aging supports older adults through
                  home care, case management, Meals on Wheels, social work, and
                  other community services. The pilot focused on people living
                  at home who can experience gaps in day-to-day conversation
                  and routine support.
                </p>
                <p>
                  The study explored participants&apos; experience of using the
                  Companion, perceived changes in loneliness and social
                  engagement, and whether reminders helped with medications or
                  daily tasks.
                </p>
              </div>
            </div>

            <dl className="mt-16 grid border-y border-indigo-100 sm:grid-cols-2 lg:grid-cols-4">
              {studyDetails.map(([term, detail]) => (
                <div className="border-indigo-100 py-7 sm:px-6 sm:first:pl-0 sm:odd:border-r lg:border-r lg:first:pl-0 lg:last:border-r-0" key={term}>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-600">{term}</dt>
                  <dd className="mt-3 text-sm leading-6 text-slate-600">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="what-was-tested" className="bg-slate-50 py-20 lg:py-28">
          <div className="container grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <span className="section-kicker">The intervention</span>
              <h2 id="what-was-tested" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                An AI voice companion shaped around life at home.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600 lg:text-lg">
                The Amethyst Companion provided conversational engagement,
                personalised reminders, everyday information, emotional
                wellbeing check-ins, and a way for care teams to understand
                engagement patterns over time.
              </p>
              <p className="mt-8 border-l-2 border-indigo-300 pl-5 text-sm leading-6 text-slate-500">
                The Companion complements rather than replaces human care. It
                does not diagnose, treat, or provide emergency services.
              </p>
            </div>

            <ul className="grid gap-4 text-sm leading-6 text-slate-700 sm:grid-cols-2">
              {[
                "Daily conversation around personal interests",
                "Medication and routine reminders",
                "Emotional wellbeing check-ins",
                "Engagement insights for care teams",
              ].map((item) => (
                <li className="min-h-44 rounded-3xl border border-indigo-100 bg-white p-7" key={item}>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700" aria-hidden="true">✓</span>
                  <p className="mt-10 font-semibold text-slate-800">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="pilot-findings" className="bg-[#24264f] py-20 text-white lg:py-28">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div>
                <span className="section-kicker light">Pilot findings</span>
                <h2 id="pilot-findings" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                  Participants reported encouraging early signals.
                </h2>
              </div>
              <div className="text-base leading-8 text-indigo-100">
                <p>
                  Participants described their experience of using the
                  Companion and perceived changes in daily life, connection,
                  and loneliness after the eight-week pilot.
                </p>
                <p className="mt-5 font-semibold text-white">
                  All percentages below are self-reported findings from a small
                  pilot and should be read as early evidence rather than proof
                  of clinical effectiveness.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
              {reportedOutcomes.map((outcome) => (
                <article className="min-h-56 bg-[#2d2f60] p-7 lg:p-8" key={outcome.label}>
                  <strong className="font-['Libre_Franklin'] text-5xl font-medium text-[#bfc1ff]">
                    {outcome.value}
                  </strong>
                  <p className="mt-8 max-w-48 text-sm leading-6 text-indigo-100">{outcome.label}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article className="rounded-3xl border border-white/15 bg-white/[0.06] p-8">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#bfc1ff]">Medication reminders</span>
                <p className="mt-5 text-lg leading-8 text-indigo-100">
                  <strong className="text-white">80% of participants self-reported</strong> that
                  the Companion helped them better remember to take medication
                  on time.
                </p>
              </article>
              <article className="rounded-3xl border border-white/15 bg-white/[0.06] p-8">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#bfc1ff]">Continued use</span>
                <p className="mt-5 text-lg leading-8 text-indigo-100">
                  At the end of the pilot, <strong className="text-white">every participant chose to continue using the Companion</strong>.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="participant-voices" className="bg-white py-20 lg:py-28">
          <div className="container">
            <div className="max-w-2xl">
              <span className="section-kicker">In their own words</span>
              <h2 id="participant-voices" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                What participants and the care team said.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {participantQuotes.map((quote) => (
                <blockquote className="flex min-h-72 flex-col rounded-3xl border border-indigo-100 bg-slate-50 p-8" key={quote}>
                  <span className="text-5xl leading-none text-indigo-300" aria-hidden="true">“</span>
                  <p className="mt-5 text-xl leading-8 text-slate-800">{quote}</p>
                  <cite className="mt-auto pt-8 text-xs font-bold not-italic uppercase tracking-[0.12em] text-indigo-600">
                    Pilot participant
                  </cite>
                </blockquote>
              ))}
              <blockquote className="flex min-h-72 flex-col rounded-3xl border border-orange-100 bg-orange-50/60 p-8">
                <span className="text-5xl leading-none text-orange-300" aria-hidden="true">“</span>
                <p className="mt-5 text-lg leading-8 text-slate-800">
                  It provides another resource for us to refer to help somebody
                  out who is struggling or isolated so they can stay in their
                  home longer.
                </p>
                <cite className="mt-auto pt-8 text-xs font-bold not-italic uppercase tracking-[0.12em] text-orange-700">
                  Lake County Council on Aging
                </cite>
              </blockquote>
            </div>
          </div>
        </section>

        <section aria-labelledby="full-study" className="bg-[radial-gradient(circle_at_50%_25%,#fff_0,#f0f1ff_58%,#e5e7ff_100%)] py-20 text-center lg:py-28">
          <div className="container max-w-3xl">
            <span className="section-kicker">Read the full case study</span>
            <h2 id="full-study" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
              Want to explore the pilot in more detail?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 lg:text-lg">
              Use our contact form to request the full Lake County Council on
              Aging case study or discuss what a focused pilot could look like
              for your organization.
            </p>
            <Link
              className="button mt-8"
              href={contactHref({ inquiry: "case-study", setting: "aging-services", study: "lake-county-council-on-aging" })}
            >
              Request the full case study <span aria-hidden="true">→</span>
            </Link>
            <p className="mx-auto mt-8 max-w-2xl text-xs leading-5 text-slate-500">
              Findings are preliminary and should not be interpreted as
              evidence of diagnosis, treatment, or guaranteed outcomes.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
