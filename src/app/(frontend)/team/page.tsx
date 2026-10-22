import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

interface TeamProfile {
  name: string
  role: string
  image: string
  linkedin: string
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
    bio: "Rebecca’s path to founding Amethyst Care began while caring for both of her parents. She experienced the day-to-day work of coordinating medication, appointments, routines, and communication, often while trying to make systems designed for care fit the realities of home. Watching her parents struggle with screen-based tools—especially when reduced mobility made even simple inputs difficult—gave her a firsthand understanding of the pressure placed on both older adults and the people caring for them. That experience continues to shape how she leads: with empathy for families, respect for independence, and a practical understanding of what care looks like beyond the clinic.",
  },
  {
    name: "Hesham Gibriel",
    role: "Head of AI",
    image: "/amethyst-assets/team/hesham-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/hesham-gibriel-6239501b3/",
  },
  {
    name: "Milad Fartash",
    role: "Head of Technology Development",
    image: "/amethyst-assets/team/milad-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/milad-fartash-318b00208/",
  },
  {
    name: "Emmy Stinebruner",
    role: "Product Manager",
    image: "/amethyst-assets/team/emmy-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/emmy-stinebruner-8a876b252/",
  },
  {
    name: "Niall O’Kelly",
    role: "CFO",
    image: "/amethyst-assets/team/niall-headshot.jpeg",
    linkedin: "https://www.linkedin.com/in/niall-o-kelly-119ba35b/",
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
  title: "Our Team | Amethyst Care",
  description:
    "Meet the team building the Amethyst Care Companion and its care-team engagement platform.",
}

export default function TeamPage() {
  return (
    <div className="team-page">
      <header className="contact-header">
        <div className="nav-wrap">
          <Link className="logo" href="/" aria-label="Amethyst Care home">
            <img src="/amethyst-assets/amethyst-logo.png" alt="" />
            <span>Amethyst Care</span>
          </Link>
          <nav className="contact-nav" aria-label="Team page navigation">
            <Link href="/#solution">Solution</Link>
            <Link href="/#outcomes">Outcomes</Link>
            <Link href="/#deployment">Deployment</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="button button-small" href="/contact">
            Start a pilot
          </Link>
        </div>
      </header>

      <main>
        <section className="team-hero">
          <div className="team-hero-glow" />
          <div className="container team-hero-inner">
            <span className="section-kicker">The people behind Amethyst Care</span>
            <h1>Building technology around the realities of care.</h1>
            <p>
              We bring together expertise in healthcare, artificial intelligence,
              product development, research, and operations to help care teams
              support older adults more consistently.
            </p>
          </div>
        </section>

        <section className="team-section">
          <div className="container">
            <div className="team-section-heading">
              <span>Our team</span>
              <h2>One mission. Different disciplines.</h2>
              <p>
                A multidisciplinary team developing the Amethyst Care Companion
                and the tools care organizations need to put engagement data into
                action.
              </p>
            </div>

            <div className="team-grid">
              {team.map((member, index) => (
                <article
                  className={index === 0 ? "team-card team-card-featured" : "team-card"}
                  key={member.name}
                >
                  <div className="team-photo">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role} at Amethyst Care`}
                      width={800}
                      height={800}
                      sizes={index === 0 ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 100vw, 33vw"}
                    />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="team-card-copy">
                    <span>{member.role}</span>
                    <h3>{member.name}</h3>
                    {member.bio && <p>{member.bio}</p>}
                    <a
                      className="linkedin-link"
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${member.name} on LinkedIn`}
                    >
                      <LinkedInIcon />
                    </a>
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
                <article className="advisor-card" key={advisor.name}>
                  <Image
                    src={advisor.image}
                    alt={`${advisor.name}, advisor to Amethyst Care`}
                    width={800}
                    height={800}
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                  <div>
                    <span>{advisor.role}</span>
                    <h3>{advisor.name}</h3>
                    {advisor.bio && <p>{advisor.bio}</p>}
                    <a
                      className="linkedin-link linkedin-link-light"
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

      <footer>
        <div className="container footer-top">
          <div className="footer-brand">
            <Link className="logo" href="/" aria-label="Amethyst Care home">
              <img src="/amethyst-assets/amethyst-logo.png" alt="" />
              <span>Amethyst Care</span>
            </Link>
            <p>AI voice technology for proactive senior care.</p>
          </div>
          <div className="footer-links">
            <strong>Solution</strong>
            <Link href="/#solution">Capabilities</Link>
            <Link href="/#outcomes">Outcomes</Link>
            <Link href="/#deployment">Deployment</Link>
          </div>
          <div className="footer-links">
            <strong>Company</strong>
            <Link href="/team">Our team</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <strong>Get started</strong>
            <Link href="/contact">90-day pilot</Link>
            <a href="mailto:info@amethystcare.ie">info@amethystcare.ie</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Amethyst Care. All rights reserved.</span>
          <div className="footer-legal">
            <Link href="/terms-of-service">Terms of Service</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
          <span>Helping care organizations extend the reach of human care.</span>
        </div>
      </footer>
    </div>
  )
}
