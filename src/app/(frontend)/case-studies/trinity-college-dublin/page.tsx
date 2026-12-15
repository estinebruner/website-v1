import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../../contact/options"
import SiteFooter from "../../site-footer"
import SiteHeader from "../../site-header"

const reportedOutcomes = [
  {
    value: "80%",
    label: "self-reported improvement in medication adherence",
  },
  {
    value: "73%",
    label: "self-reported improvement in daily task completion",
  },
  {
    value: "40%",
    label: "self-reported increased social engagement",
  },
  {
    value: "80%",
    label: "self-reported that the Companion was easy to use",
  },
]

const studyDetails = [
  ["Study group", "Older adults aged 65–85"],
  ["Duration", "Eight weeks of use in Ohio, United States"],
  ["Approach", "Interviews, observation, questionnaires, and healthcare screenings"],
  ["Setting", "Private residences and senior living communities"],
]

const participantQuotes = [
  "It’s nice to have another voice there that puts you in a good mood.",
  "She perks you up and there is a lot of laughter, laughter is good for you.",
  "She helped me get out of bed.",
]

export const metadata: Metadata = {
  title: "Trinity College Dublin Pilot Study | Amethyst Care",
  description:
    "Explore findings from an eight-week Trinity College Dublin pilot evaluating the usability and efficacy of the Amethyst Care Companion with older adults.",
}

export default function TrinityCollegeDublinCaseStudyPage() {
  return (
    <div className="inner-page overflow-x-hidden">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_82%_18%,#e0e3ff_0,transparent_34%),linear-gradient(125deg,#fbfbfd_0,#f0f2ff_100%)] pb-20 pt-36 sm:pt-40 lg:pb-28 lg:pt-48">
          <div className="container relative">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
              <Link className="font-semibold text-indigo-700 hover:text-indigo-950" href="/case-studies">
                Case studies
              </Link>
              <span className="mx-3" aria-hidden="true">/</span>
              <span>Trinity College Dublin</span>
            </nav>

            <div className="grid items-end gap-12 lg:grid-cols-[1fr_19rem] lg:gap-20">
              <div>
                <span className="section-kicker">Research collaboration · Pilot study</span>
                <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                  Evaluating an AI voice companion with older adults.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">
                  An eight-week pilot led through Trinity College Dublin&apos;s
                  ADAPT Research Centre explored the Amethyst Companion&apos;s
                  usability, screening accuracy, and potential to support
                  everyday routines and emotional wellbeing.
                </p>
              </div>

              <aside className="border-l-2 border-indigo-200 pl-6">
                <Image
                  src="/amethyst-assets/partners/tcd-logo.png"
                  alt="Trinity College Dublin"
                  width={240}
                  height={100}
                  className="h-16 w-auto object-contain object-left"
                />
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  Research conducted with participants recruited through three
                  older-adult and senior living organizations in Ohio.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section aria-labelledby="study-overview" className="bg-white py-20 lg:py-28">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <span className="section-kicker">Study overview</span>
                <h2 id="study-overview" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                  A focused test in real living environments.
                </h2>
              </div>
              <div className="space-y-5 text-base leading-8 text-slate-600 lg:text-lg">
                <p>
                  The pilot examined whether a voice-first companion could be
                  straightforward for older adults to use while supporting
                  reminders, conversation, social engagement, and healthcare
                  screenings.
                </p>
                <p>
                  The study took place across private homes and senior living
                  communities, helping the research team understand how an AI
                  voice companion could fit into different daily routines and
                  care environments.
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
                An AI voice companion shaped around everyday life.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600 lg:text-lg">
                The Amethyst Companion offered conversational support,
                personalised reminders, useful information, emotional wellbeing
                check-ins, and healthcare screenings through an accessible
                voice-first experience.
              </p>
              <p className="mt-8 border-l-2 border-indigo-300 pl-5 text-sm leading-6 text-slate-500">
                The Companion does not diagnose or treat medical conditions.
                Healthcare screenings completed during the pilot were compared
                with screenings conducted by an in-person clinician.
              </p>
            </div>

            <ul className="grid gap-4 text-sm leading-6 text-slate-700 sm:grid-cols-2">
              {[
                "Daily engagement around personal interests",
                "Medication and routine reminders",
                "Emotional wellbeing check-ins",
                "Healthcare screenings",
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
                  Self-reported findings showed promising early signals.
                </h2>
              </div>
              <div className="text-base leading-8 text-indigo-100">
                <p>
                  Residents and patients described changes in daily routines,
                  engagement, and their experience of using the Companion.
                </p>
                <p className="mt-5 font-semibold text-white">
                  All percentages below are self-reported findings from the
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

            <article className="mt-8 rounded-3xl border border-white/15 bg-white/[0.06] p-8 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#bfc1ff]">Clinician comparison</span>
                <h3 className="mt-4 text-2xl font-medium">Healthcare screenings</h3>
              </div>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-indigo-100 lg:mt-0">
                Healthcare screenings achieved a <strong className="text-white">90% accuracy rating</strong> when
                compared with screenings conducted by an in-person clinician.
              </p>
            </article>
          </div>
        </section>

        <section aria-labelledby="resident-voices" className="bg-white py-20 lg:py-28">
          <div className="container">
            <div className="max-w-2xl">
              <span className="section-kicker">In their own words</span>
              <h2 id="resident-voices" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                What residents and patients say.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {participantQuotes.map((quote) => (
                <blockquote className="flex min-h-72 flex-col rounded-3xl border border-indigo-100 bg-slate-50 p-8" key={quote}>
                  <span className="text-5xl leading-none text-indigo-300" aria-hidden="true">“</span>
                  <p className="mt-5 text-xl leading-8 text-slate-800">{quote}</p>
                  <cite className="mt-auto pt-8 text-xs font-bold not-italic uppercase tracking-[0.12em] text-indigo-600">
                    Pilot participant
                  </cite>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="full-study" className="bg-[radial-gradient(circle_at_50%_25%,#fff_0,#f0f1ff_58%,#e5e7ff_100%)] py-20 text-center lg:py-28">
          <div className="container max-w-3xl">
            <span className="section-kicker">Read the full case study</span>
            <h2 id="full-study" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
              Want to explore the research in more detail?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 lg:text-lg">
              Use our contact form to request the full Trinity College Dublin
              case study or discuss what a focused pilot could look like for
              your organization.
            </p>
            <Link
              className="button mt-8"
              href={contactHref({ inquiry: "case-study", setting: "research", study: "trinity-college-dublin" })}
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
