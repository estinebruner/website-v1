import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

interface TeamProfile {
  name: string
  role: string
  image: string
  linkedin?: string
  bio?: string
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="currentColor"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      className="h-5 w-5 shrink-0"
    >
      <path d="M6.5 8.25H3.25V21H6.5V8.25ZM4.88 3A1.88 1.88 0 1 0 4.88 6.75 1.88 1.88 0 0 0 4.88 3ZM21 13.7c0-3.84-2.05-5.63-4.78-5.63a4.14 4.14 0 0 0-3.73 2.05V8.25H9.25V21h3.24v-6.31c0-1.66.32-3.27 2.38-3.27 2.03 0 2.05 1.9 2.05 3.38V21H21v-7.3Z" />
    </svg>
  )
}

const team: TeamProfile[] = [
  {
    name: "Rebecca McManus",
    role: "CEO & Founder",
    image: "/amethyst-assets/team/rebecca-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/rebecca-mcmanus-59344a77/",
  },
  {
    name: "Hesham Gibriel",
    role: "Head of AI",
    image: "/amethyst-assets/team/hesham-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/hesham-gibriel-6239501b3/",
  },
  {
    name: "Alison Brannigan",
    role: "Commercial Director",
    image: "/amethyst-assets/team/alison-headshot.png",
    linkedin: "https://www.linkedin.com/in/alison-b-b35205107/",
  },
  {
    name: "Milad Fartash",
    role: "Head of Technology Development",
    image: "/amethyst-assets/team/milad-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/milad-fartash-318b00208/",
  },
  {
    name: "Emmy Stinebruner",
    role: "Technical Product Manager",
    image: "/amethyst-assets/team/emmy-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/emmy-stinebruner-8a876b252/",
  },
  {
    name: "Riddhi Parulekar",
    role: "DevOps Engineer",
    image: "/amethyst-assets/team/riddhi-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/riddhiparulekar/",
  },
]

const advisors: TeamProfile[] = [
  {
    name: "Prof. Vinny Wade",
    role: "Advisor",
    image: "/amethyst-assets/team/vinny-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/vincentwade/",
    bio: "Professor of Computer Science at Trinity College Dublin and Co-Founder and Director of the ADAPT Centre. Vinny has supported multiple successful spinouts, including SoapBox Labs, which exited in 2023.",
  },
  {
    name: "Sean McLaughlin",
    role: "Advisor",
    image: "/amethyst-assets/team/sean-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/se%C3%A1n-mcloughlin/",
    bio: "Chief product manager with more than 15 years of experience building and scaling digital products. Sean was CEO of ResHub, which exited in 2024.",
  },
]

export const metadata: Metadata = {
  title: "About us | Amethyst Care",
  description:
    "Discover the story behind Amethyst Care and meet the team and advisors building the Amethyst Care Companion.",
}

export default function TeamPage() {
  return (
    <div className="team-page overflow-x-hidden">
      <SiteHeader />

      <main>
        <section className="team-hero">
          <div className="team-hero-glow" />
          <div className="container team-hero-inner">
            <span className="section-kicker">
              About us
            </span>
            <h1>Building technology around the realities of care.</h1>
            <p>
              We bring together expertise in healthcare, artificial
              intelligence, product development, research, and operations to
              help care teams support older adults more consistently.
            </p>
          </div>
        </section>

        <section aria-labelledby="story-heading" className="bg-white py-16 lg:py-24">
          <div className="container grid gap-8 border-b border-indigo-100 pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:pb-24">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-indigo-700">Our story</span>
              <h2 id="story-heading" className="mt-4 max-w-md text-4xl font-medium leading-tight lg:text-5xl">
                It began with the realities of care at home.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:text-lg">
              <p>
                Rebecca McManus’s path to founding Amethyst Care began while caring
                for both of her parents. She experienced the day-to-day work of
                coordinating medication, appointments, routines, and communication,
                often while trying to make systems designed for care fit the
                realities of home.
              </p>
              <p>
                Watching her parents struggle with screen-based tools—especially
                when reduced mobility made even simple inputs difficult—gave her
                a firsthand understanding of the pressure placed on both older
                adults and the people caring for them.
              </p>
              <p>
                That experience continues to shape Amethyst Care: empathy for
                patients and families, respect for independence, and a practical
                understanding of care beyond the clinic. Today, our team is
                building the Amethyst Care Companion to help care organizations
                extend human connection and everyday support.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="core-team-heading" className="bg-white pb-20 lg:pb-28">
          <div className="container">
            <div className="mb-12 max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-indigo-700">Core team</span>
              <h2 id="core-team-heading" className="my-4 text-4xl font-medium leading-tight lg:text-5xl">One mission. Different disciplines.</h2>
              <p className="text-base leading-relaxed text-slate-600">
                A multidisciplinary team developing the Amethyst Care Companion
                and the tools care organizations need to put engagement data
                into action.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-10 min-[520px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {team.map((member) => (
                <article
                  className="group min-w-0"
                  key={member.name}
                >
                  <div className="aspect-square overflow-hidden bg-indigo-50">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role} at Amethyst Care`}
                      width={800}
                      height={800}
                      sizes="(max-width: 519px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
                      className="h-full w-full object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0 group-focus-within:grayscale-0 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="mt-5 border-t border-indigo-100 pt-4">
                    <h3 className="text-xl font-medium leading-snug">{member.name}</h3>
                    <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{member.role}</p>
                    {member.linkedin && (
                      <a
                        className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:rounded focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4"
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${member.name} on LinkedIn (opens in a new tab)`}
                      >
                        <LinkedInIcon />
                        LinkedIn <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="advisors-section">
          <div className="container">
            <div className="advisors-heading">
              <span>Advisors</span>
              <h2>Guided by experience in research and care delivery.</h2>
            </div>
            <div className="advisors-grid">
              {advisors.map((advisor) => (
                <article className="advisor-card group" key={advisor.name}>
                  <Image
                    src={advisor.image}
                    alt={`${advisor.name}, advisor to Amethyst Care`}
                    width={800}
                    height={800}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    className="grayscale! transition-[filter] duration-500 group-hover:grayscale-0! group-focus-within:grayscale-0! motion-reduce:transition-none"
                  />
                  <div>
                    <span className="text-sm!">{advisor.role}</span>
                    <h3>{advisor.name}</h3>
                    {advisor.bio && <p className="text-sm!">{advisor.bio}</p>}
                    <a
                      className="linkedin-link linkedin-link-light min-h-11 min-w-11 focus-visible:ring-2 focus-visible:ring-white"
                      href={advisor.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${advisor.name} on LinkedIn`}
                    >
                      <LinkedInIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="team-cta">
          <div className="container team-cta-inner">
            <span className="section-kicker">Work with Amethyst Care</span>
            <h2>Let&apos;s build a stronger layer of everyday support.</h2>
            <p>
              Talk to our team about a focused pilot for your hospital, senior
              living community, or care organization.
            </p>
            <Link className="button" href="/contact">
              Contact our team <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
