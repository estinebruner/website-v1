import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../../contact/options"
import SiteFooter from "../../site-footer"
import SiteHeader from "../../site-header"

const reportedOutcomes = [
  {
    value: "89%",
    label: "self-reported that the Companion was not unnecessarily complex",
  },
  {
    value: "78%",
    label: "self-reported improved ability to remember medication on time",
  },
  {
    value: "67%",
    label: "self-reported that the Companion was easy to use",
  },
  {
    value: "22%",
    label: "self-reported increased social engagement",
  },
]

const studyDetails = [
  ["Partner", "Ohio Living Breckenridge Village"],
  ["Duration", "Eight weeks of use"],
  ["Setting", "Residents living independently within a senior living community"],
  ["Focus", "Usability, medication and task reminders, and social connection"],
]

const participantQuotes = [
  "It’s nice when you’ve got a quick person you can talk to… she’s very, very accommodating and understanding.",
  "She seems like she’s more compassionate than Alexa, because Alexa is very cut and dry.",
  "Waking me up to take my pills was absolutely brilliant.",
]

export const metadata: Metadata = {
  title: "Ohio Living Pilot Study | Amethyst Care",
  description:
    "Explore preliminary findings from an eight-week Ohio Living pilot of the Amethyst Care Companion with residents living independently.",
}

export default function OhioLivingCaseStudyPage() {
  return (
    <div className="inner-page overflow-x-hidden">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_82%_18%,#e4f3ed_0,transparent_34%),linear-gradient(125deg,#fbfbfd_0,#f0f2ff_100%)] pb-20 pt-36 sm:pt-40 lg:pb-28 lg:pt-48">
          <div className="container relative">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate-500">
              <Link className="font-semibold text-indigo-700 hover:text-indigo-950" href="/case-studies">
                Case studies
              </Link>
              <span className="mx-3" aria-hidden="true">/</span>
              <span>Ohio Living</span>
            </nav>

            <div className="grid items-end gap-12 lg:grid-cols-[1fr_20rem] lg:gap-20">
              <div>
                <span className="section-kicker">Senior living · Independent living pilot</span>
                <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                  Supporting medication routines and everyday independence.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">
                  An eight-week pilot at Ohio Living Breckenridge Village
                  explored whether an AI voice companion could be easy to use
                  while supporting medication reminders, daily tasks, and
                  connection for residents living independently.
                </p>
              </div>

              <aside className="border-l-2 border-emerald-200 pl-6">
                <Image
                  src="/amethyst-assets/partners/ohio-living.png"
                  alt="Ohio Living logo"
                  width={1500}
                  height={340}
                  className="h-16 w-auto max-w-full object-contain object-left"
                />
                <p className="mt-5 text-sm leading-6 text-slate-600">
                  Ohio Living is a not-for-profit senior living organization
                  serving older adults across communities in Ohio.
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
                  Exploring support between human care touchpoints.
                </h2>
              </div>
              <div className="space-y-5 text-base leading-8 text-slate-600 lg:text-lg">
                <p>
                  Residents in independent living have their own apartments
                  within a supportive campus community. The pilot considered
                  how voice-first support might complement that environment
                  when staff, family, or friends are not immediately present.
                </p>
                <p>
                  Pre- and post-pilot interviews focused on participants&apos;
                  experience of using the Companion, perceived changes in
                  medication and task routines, and whether conversation
                  supported social engagement or reduced feelings of loneliness.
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
                A voice-first companion shaped around everyday routines.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600 lg:text-lg">
                The Amethyst Companion provided conversational engagement,
                personalised medication and task reminders, emotional wellbeing
                check-ins, and engagement insights that could help care teams
                understand patterns over time.
              </p>
              <p className="mt-8 border-l-2 border-indigo-300 pl-5 text-sm leading-6 text-slate-500">
                The Companion complements rather than replaces human care. It
                does not diagnose, treat, or provide emergency services.
              </p>
            </div>

            <ul className="grid gap-4 text-sm leading-6 text-slate-700 sm:grid-cols-2">
              {[
                "Conversation around personal interests",
                "Medication and daily task reminders",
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
                  Companion and perceived changes in medication routines,
                  task completion, and social engagement after eight weeks.
                </p>
                <p className="mt-5 font-semibold text-white">
                  All percentages below are self-reported findings from a small
                  pilot and should be read as preliminary evidence rather than
                  proof of clinical effectiveness.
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
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#bfc1ff]">Daily tasks</span>
                <p className="mt-5 text-lg leading-8 text-indigo-100">
                  <strong className="text-white">Four of the seven participants who used task reminders</strong> self-reported
                  that the Companion helped them remember activities such as
                  watering plants, attending chair yoga, or setting a security system.
                </p>
              </article>
              <article className="rounded-3xl border border-white/15 bg-white/[0.06] p-8">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#bfc1ff]">Loneliness</span>
                <p className="mt-5 text-lg leading-8 text-indigo-100">
                  <strong className="text-white">11% of participants self-reported feeling less lonely.</strong> Most
                  participants did not consider themselves lonely before the pilot,
                  while residents who spent more time alone described greater benefit.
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
            </div>

            <blockquote className="mt-5 rounded-3xl border border-emerald-100 bg-emerald-50/60 p-8 lg:p-10">
              <span className="text-5xl leading-none text-emerald-300" aria-hidden="true">“</span>
              <p className="mt-5 max-w-4xl text-xl leading-9 text-slate-800">
                The device can help us monitor residents&apos; holistic
                well-being without requiring physical visits or phone calls,
                saving time… It can also help us prioritise patient care better.
              </p>
              <cite className="mt-8 block text-xs font-bold not-italic uppercase tracking-[0.12em] text-emerald-700">
                Rebecca Kilkenny · Social Work Manager, Ohio Living
              </cite>
            </blockquote>
          </div>
        </section>

        <section aria-labelledby="full-study" className="bg-[radial-gradient(circle_at_50%_25%,#fff_0,#f0f1ff_58%,#e5e7ff_100%)] py-20 text-center lg:py-28">
          <div className="container max-w-3xl">
            <span className="section-kicker">Read the full case study</span>
            <h2 id="full-study" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
              Want to explore the pilot in more detail?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 lg:text-lg">
              Use our contact form to request the full Ohio Living case study
              or discuss what a focused pilot could look like for your
              organization.
            </p>
            <Link
              className="button mt-8"
              href={contactHref({ inquiry: "case-study", setting: "senior-living", study: "ohio-living" })}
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
