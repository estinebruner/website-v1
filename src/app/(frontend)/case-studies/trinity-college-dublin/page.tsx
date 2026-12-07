import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import SiteFooter from "../../site-footer"
import SiteHeader from "../../site-header"

const reportedOutcomes = [
  {
    value: "80%",
    label: "reported improved medication adherence",
  },
  {
    value: "73%",
    label: "reported improved completion of daily tasks",
  },
  {
    value: "40%",
    label: "reported increased social engagement",
  },
  {
    value: "20%",
    label: "reported reduced feelings of loneliness",
  },
]

const studyDetails = [
  ["Participants", "15 adults aged 65–85 completed the study"],
  ["Duration", "Eight weeks of use in Ohio, United States"],
  ["Approach", "Mixed-methods interviews, observation, questionnaires, and standardised assessments"],
  ["Setting", "Private residences and senior living communities"],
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
                  Evaluating an AI voice assistant with older adults.
                </h1>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">
                  An eight-week pilot led through Trinity College Dublin&apos;s
                  ADAPT Research Centre explored the Amethyst Companion&apos;s
                  usability, assessment accuracy, and potential to support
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
                  reminders, conversation, social engagement, and standardised
                  cognitive and depression screening.
                </p>
                <p>
                  Twenty people were initially recruited. Fifteen completed the
                  full study and contributed to the results. Participants lived
                  across private homes and senior living communities, creating
                  useful context for understanding where the Companion appeared
                  to offer the greatest value.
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
          <div className="container grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div className="relative grid min-h-[25rem] place-items-center overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_24px_60px_rgba(29,31,76,0.12)]">
              <div className="absolute inset-10 rounded-full bg-indigo-50" aria-hidden="true" />
              <Image
                src="/amethyst-assets/case-studies/trinity-pilot-companion.jpg"
                alt="The tabletop speaker and microphone used for the Amethyst Companion pilot"
                width={640}
                height={480}
                sizes="(max-width: 1023px) 100vw, 44vw"
                className="relative h-auto w-full max-w-lg mix-blend-multiply"
              />
            </div>

            <div>
              <span className="section-kicker">The intervention</span>
              <h2 id="what-was-tested" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                Voice-led support, shaped around each participant.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600 lg:text-lg">
                Participants used a smart speaker and microphone system with
                natural-language processing. They could ask about news and
                weather, hold conversations, receive personalised reminders,
                complete emotional wellbeing check-ins, and take cognitive and
                depression screening assessments.
              </p>
              <ul className="mt-8 grid gap-4 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                {[
                  "Daily engagement around personal interests",
                  "Medication and routine reminders",
                  "Emotional wellbeing check-ins",
                  "Care team visibility through the portal",
                ].map((item) => (
                  <li className="flex gap-3 border-t border-indigo-100 pt-4" key={item}>
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-l-2 border-indigo-300 pl-5 text-sm leading-6 text-slate-500">
                The Companion does not diagnose or treat medical conditions.
                Screening results in this pilot were compared with assessments
                administered by the study&apos;s clinical lead.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="pilot-findings" className="bg-[#24264f] py-20 text-white lg:py-28">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div>
                <span className="section-kicker light">Pilot findings</span>
                <h2 id="pilot-findings" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                  Promising signals, with the strongest response from people living alone.
                </h2>
              </div>
              <div className="text-base leading-8 text-indigo-100">
                <p>
                  Participants gave the Companion an overall usability rating of
                  3.6 out of 5. Most said they could imagine people learning to
                  use it quickly, and 80% said they would not need support from
                  a technical person.
                </p>
                <p className="mt-5">
                  The percentages below are participant-reported changes during
                  a small pilot. They should be read as early evidence rather
                  than proof of clinical effectiveness.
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

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <article className="rounded-3xl border border-white/15 bg-white/[0.06] p-8">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#bfc1ff]">Assessment comparison</span>
                <div className="mt-7 grid grid-cols-2 gap-6">
                  <div>
                    <strong className="text-4xl font-medium">100%</strong>
                    <p className="mt-2 text-sm leading-6 text-indigo-100">agreement for the GDS-4 depression screen</p>
                  </div>
                  <div>
                    <strong className="text-4xl font-medium">80%</strong>
                    <p className="mt-2 text-sm leading-6 text-indigo-100">agreement for the 6-CIT cognitive assessment</p>
                  </div>
                </div>
              </article>

              <article className="rounded-3xl bg-[#e6e7ff] p-8 text-slate-900">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-700">Post-pilot choice</span>
                <p className="mt-5 text-lg leading-8">
                  <strong>All five participants</strong> living alone in private
                  residences chose to keep the Companion, compared with 53% of
                  participants overall.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="interpretation" className="bg-white py-20 lg:py-28">
          <div className="container grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
            <div>
              <span className="section-kicker">Interpreting the result</span>
              <h2 id="interpretation" className="mt-4 max-w-2xl text-4xl font-medium leading-tight lg:text-5xl">
                Context mattered as much as the headline numbers.
              </h2>
              <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
                <p>
                  Most participants did not describe themselves as lonely at
                  the start of the study. Many lived in a senior community with
                  daily opportunities for social activity, limiting the room
                  for measurable change in loneliness.
                </p>
                <p>
                  People living alone in private residences were more likely to
                  report reduced loneliness and increased social engagement.
                  Participants also described individual benefits including
                  greater motivation, support with eating routines, and peace of
                  mind from hearing another voice in the home.
                </p>
              </div>

              <blockquote className="mt-10 border-l-4 border-indigo-500 bg-indigo-50 px-7 py-8">
                <p className="text-xl leading-9 text-slate-800">
                  “Dotti is much more extensive in terms of the depth of her
                  response… That&apos;s great.”
                </p>
                <cite className="mt-4 block text-sm font-semibold not-italic text-indigo-700">Pilot participant</cite>
              </blockquote>
            </div>

            <aside className="self-start rounded-3xl border border-indigo-100 bg-slate-50 p-8 lg:p-10">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-600">Study team</span>
              <p className="mt-5 text-lg font-medium leading-8 text-slate-900">
                Rebecca McManus, Lucy Hederman, Gillian Berry, and Emily Stinebruner
              </p>
              <p className="mt-5 text-sm leading-6 text-slate-600">
                Ethical approval was granted by the Trinity College Dublin
                Research Ethics Committee, and all participants provided
                informed consent.
              </p>
              <dl className="mt-8 space-y-5 border-t border-indigo-100 pt-7">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-indigo-600">Usability</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">Questionnaires based on the System Usability Scale framework</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-indigo-600">Screening</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">GDS-4 depression and 6-CIT cognitive assessments</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-indigo-600">Experience</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">Semi-structured interviews and researcher observation</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section aria-labelledby="limitations" className="bg-slate-50 py-20 lg:py-28">
          <div className="container">
            <div className="max-w-3xl">
              <span className="section-kicker">What the team learned</span>
              <h2 id="limitations" className="mt-4 text-4xl font-medium leading-tight lg:text-5xl">
                The pilot also identified what needed to improve.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600 lg:text-lg">
                A small sample, varied baseline loneliness, and interruptions
                during the study mean the results require cautious
                interpretation. Technical friction also shaped the experience.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Wake-word reliability",
                  copy: "Background audio sometimes activated the device, while accent-related mistranscriptions meant it did not always respond when called.",
                },
                {
                  number: "02",
                  title: "Response latency",
                  copy: "The non-streaming language model used during testing could take up to ten seconds to respond, which some participants found frustrating.",
                },
                {
                  number: "03",
                  title: "Real-world interruptions",
                  copy: "Internet and electricity outages, holidays, and one hospital stay affected continuity of use during the eight-week period.",
                },
              ].map((learning) => (
                <article className="rounded-3xl border border-indigo-100 bg-white p-8" key={learning.number}>
                  <span className="text-xs font-bold text-indigo-500">{learning.number}</span>
                  <h3 className="mt-12 text-2xl font-medium">{learning.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{learning.copy}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-indigo-100 p-8 md:flex md:items-center md:justify-between md:gap-12 lg:p-10">
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-700">From pilot to product</span>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  Later versions introduced streaming responses, stronger
                  localisation and personalisation, and an emergency support
                  feature—areas the study recommends evaluating in future,
                  larger-scale research.
                </p>
              </div>
              <Link className="button mt-7 shrink-0 md:mt-0" href="/contact">
                Discuss a research pilot <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="mt-8 text-xs leading-5 text-slate-500">
              This page summarises a draft pilot evaluation supplied by the
              study team. Findings are preliminary, based on 15 participants,
              and should not be interpreted as evidence of diagnosis, treatment,
              or guaranteed outcomes.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
