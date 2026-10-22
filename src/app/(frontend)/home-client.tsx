"use client"

import { useEffect, useState } from "react"

type IconName = "arrow" | "calendar" | "check" | "family" | "heart" | "lock" | "message" | "moon" | "phone" | "shield" | "spark" | "sun" | "voice"

interface IconProps {
  name: IconName
  size?: number
}

function Icon({ name, size = 20 }: IconProps) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <path d="M6 2v4M18 2v4M3 9h18" />
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M8 14h3M8 17h6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    family: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c.5-4 2.5-6 6-6s5.5 2 6 6M15 15c3.2-.4 5.2 1.3 6 4.5" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
      </>
    ),
    message: (
      <>
        <path d="M21 14a4 4 0 0 1-4 4H9l-6 3V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
        <path d="M8 10h.01M12 10h.01M16 10h.01" />
      </>
    ),
    moon: (
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    spark: (
      <path d="m12 3-1.2 4.2a5 5 0 0 1-3.5 3.5L3 12l4.3 1.2a5 5 0 0 1 3.5 3.5L12 21l1.2-4.3a5 5 0 0 1 3.5-3.5L21 12l-4.3-1.3a5 5 0 0 1-3.5-3.5Z" />
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    voice: (
      <>
        <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  )
}

function Logo() {
  return (
    <a className="logo" href="/" aria-label="Amethyst Care home">
      <img src="/amethyst-assets/amethyst-logo.png" alt="" />
      <span>Amethyst Care</span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePartner, setActivePartner] = useState(0)
  const [partnerCyclePaused, setPartnerCyclePaused] = useState(false)
  const [activePortalView, setActivePortalView] = useState(0)

  const partners = [
    {
      src: "/amethyst-assets/partners/tcd-logo.png",
      name: "Trinity College Dublin",
      type: "Research partner",
    },
    {
      src: "/amethyst-assets/partners/enterprise-ireland.png",
      name: "Enterprise Ireland",
      type: "Innovation partner",
    },
    {
      src: "/amethyst-assets/partners/eit-health.png",
      name: "EIT Health",
      type: "Healthcare innovation",
    },
    {
      src: "/amethyst-assets/partners/adapt-logo.png",
      name: "ADAPT Centre",
      type: "AI research partner",
    },
    {
      src: "/amethyst-assets/partners/ohio-living.png",
      name: "Ohio Living",
      type: "Senior living partner",
    },
    {
      src: "/amethyst-assets/partners/relate-care-logo.png",
      name: "RelateCare",
      type: "Care delivery partner",
    },
  ]

  const portalViews = [
    {
      name: "Network overview",
      src: "/amethyst-assets/portal/analytics-overview.png",
      description:
        "Filter performance by date, clinic, patient, and device across your care network.",
    },
    {
      name: "Engagement",
      src: "/amethyst-assets/portal/engagement-comparison.png",
      description:
        "Compare completed and missed engagements alongside clinic activity and resources.",
    },
    {
      name: "Schedules",
      src: "/amethyst-assets/portal/schedule-insights.png",
      description:
        "Understand schedule categories, interaction volume, and engagement over time.",
    },
    {
      name: "Resident trends",
      src: "/amethyst-assets/portal/resident-trends.png",
      description:
        "Explore resident demographics, schedule performance, and engagement channels.",
    },
  ]

  useEffect(() => {
    if (partnerCyclePaused) return

    const cycle = window.setInterval(() => {
      setActivePartner((current) => (current + 1) % partners.length)
    }, 2400)

    return () => window.clearInterval(cycle)
  }, [partnerCyclePaused, partners.length])

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <nav
            className={menuOpen ? "nav-links open" : "nav-links"}
            aria-label="Main navigation"
          >
            <a href="#challenges" onClick={() => setMenuOpen(false)}>
              Why Amethyst Care
            </a>
            <a href="#solution" onClick={() => setMenuOpen(false)}>
              Solution
            </a>
            <a href="#outcomes" onClick={() => setMenuOpen(false)}>
              Outcomes
            </a>
            <a href="/team" onClick={() => setMenuOpen(false)}>
              Team
            </a>
            <a href="#deployment" onClick={() => setMenuOpen(false)}>
              Deployment
            </a>
          </nav>
          <a className="button button-small nav-cta" href="/contact">
            Start a pilot <Icon name="arrow" size={17} />
          </a>
          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero section">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <Icon name="spark" size={16} /> AI voice technology for
                proactive senior care
              </div>
              <h1>Extend your care team&apos;s reach—every hour of the day.</h1>
              <p className="hero-lede">
                The Amethyst Care Companion helps hospitals and senior living
                providers deliver continuous engagement, routine support, and
                actionable wellbeing visibility between human
                touchpoints—without proportionally increasing staffing.
              </p>
              <div className="hero-actions">
                <a className="button" href="/contact">
                  Explore a 90-day pilot <Icon name="arrow" size={18} />
                </a>
                <a className="text-link" href="#solution">
                  <span className="play-icon">▶</span> See the solution
                </a>
              </div>
              <div className="trust-row">
                <div>
                  <Icon name="voice" size={19} />
                  <span>
                    <strong>24/7 engagement</strong>
                    <small>Between staff touchpoints</small>
                  </span>
                </div>
                <div>
                  <Icon name="shield" size={19} />
                  <span>
                    <strong>Care team visibility</strong>
                    <small>Signals that inform action</small>
                  </span>
                </div>
                <div>
                  <Icon name="spark" size={19} />
                  <span>
                    <strong>Simple deployment</strong>
                    <small>Hardware and onboarding included</small>
                  </span>
                </div>
              </div>
            </div>

            <div
              className="hero-visual"
              aria-label="The Amethyst Care Companion device"
            >
              <div className="photo-card">
                <img
                  src="https://images.unsplash.com/photo-1758686254563-5c5ab338c8b9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"
                  alt="An older woman smiling comfortably in her living room"
                />
              </div>
              <div className="device-wrap">
                <div className="device-aura" />
                <img
                  className="device-image"
                  src="/amethyst-assets/device.png"
                  alt="The Amethyst Care Companion speaker and microphone device"
                />
                <div className="device-shadow" />
              </div>
              <div className="speech-card">
                <span className="speech-icon">
                  <Icon name="voice" size={18} />
                </span>
                <p>
                  “Good morning, Margaret. It&apos;s time for your medication.
                  Shall I remind you after breakfast?”
                </p>
              </div>
              <div className="status-pill">
                <span /> Resident support active
              </div>
            </div>
          </div>
        </section>

        <section className="partner-bar">
          <div className="container">
            <div className="partner-heading">
              <span>Care and innovation partners</span>
              <h2>Built alongside organizations advancing better care.</h2>
            </div>
            <div
              className={
                partnerCyclePaused ? "partner-logos paused" : "partner-logos"
              }
              onMouseEnter={() => setPartnerCyclePaused(true)}
              onMouseLeave={() => setPartnerCyclePaused(false)}
              onFocus={() => setPartnerCyclePaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setPartnerCyclePaused(false)
                }
              }}
            >
              <button
                className="partner-arrow previous"
                onClick={() =>
                  setActivePartner(
                    (activePartner - 1 + partners.length) % partners.length,
                  )
                }
                type="button"
                aria-label="Previous care partner"
              >
                <Icon name="arrow" size={18} />
              </button>
              <div className="partner-stage">
                {partners.map((partner, index) => {
                  const rawOffset =
                    (index - activePartner + partners.length) % partners.length
                  const offset =
                    rawOffset > partners.length / 2
                      ? rawOffset - partners.length
                      : rawOffset
                  const position =
                    offset === 0
                      ? "active"
                      : offset < 0
                        ? `before-${Math.abs(offset)}`
                        : `after-${offset}`

                  return (
                    <button
                      className={`partner-logo ${position}`}
                      key={partner.name}
                      onClick={() => setActivePartner(index)}
                      type="button"
                      aria-label={`Show ${partner.name}`}
                      aria-pressed={activePartner === index}
                    >
                      <img src={partner.src} alt={partner.name} />
                    </button>
                  )
                })}
              </div>
              <button
                className="partner-arrow next"
                onClick={() =>
                  setActivePartner((activePartner + 1) % partners.length)
                }
                type="button"
                aria-label="Next care partner"
              >
                <Icon name="arrow" size={18} />
              </button>
            </div>
            <div className="partner-cycle-status" aria-live="polite">
              <span>
                <strong>{partners[activePartner].name}</strong>
                <small>{partners[activePartner].type}</small>
              </span>
              <div aria-hidden="true">
                {partners.map((partner, index) => (
                  <i
                    className={activePartner === index ? "active" : ""}
                    key={partner.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section intro" id="challenges">
          <div className="container">
            <div className="section-heading centered">
              <span className="section-kicker">The growing challenge</span>
              <h2>Care teams are being asked to do more with less.</h2>
              <p>
                Residents are arriving later in life with more complex needs,
                while staffing shortages and administrative work reduce the time
                available for meaningful human care.
              </p>
            </div>
            <div className="day-grid">
              <article className="day-card">
                <div className="day-icon">
                  <Icon name="heart" />
                </div>
                <span>Resident complexity</span>
                <h3>Needs are increasing</h3>
                <p>
                  Social isolation, missed medications and meals, and subtle
                  changes in wellbeing can compound before teams have the
                  opportunity to respond.
                </p>
                <div className="stat-bubble">
                  <strong>6 risks</strong>
                  <span>addressed through proactive daily engagement</span>
                </div>
              </article>
              <article className="day-card featured">
                <div className="day-icon">
                  <Icon name="calendar" />
                </div>
                <span>Staff capacity</span>
                <h3>Administration absorbs care time</h3>
                <p>
                  Routine calls, emails, check-ins, and documentation can pull
                  staff away from the moments where their expertise and empathy
                  matter most.
                </p>
                <div className="stat-bubble">
                  <strong>34–36%</strong>
                  <span>
                    of long-term care staff time can be spent on administration
                  </span>
                </div>
              </article>
              <article className="day-card">
                <div className="day-icon">
                  <Icon name="shield" />
                </div>
                <span>Reactive models</span>
                <h3>Too many tools wait for an emergency</h3>
                <p>
                  Most existing solutions respond after an event. Care
                  organizations need a scalable way to support routines and
                  surface changes earlier.
                </p>
                <div className="stat-bubble">
                  <strong>24/7</strong>
                  <span>proactive support between human interactions</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section feature-section" id="solution">
          <div className="container feature-grid">
            <div className="feature-copy">
              <span className="section-kicker light">
                The Amethyst Care Companion
              </span>
              <h2>Continuous support between human touchpoints.</h2>
              <p>
                The Amethyst Care Companion combines an easy-to-use voice
                companion with screenings, reminders, voice biomarkers, and
                care-team analytics.
              </p>
              <ul className="check-list">
                <li>
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <strong>Voice-enabled daily support</strong>
                    <small>
                      Natural conversation, routine prompts, medication
                      reminders, and social engagement.
                    </small>
                  </div>
                </li>
                <li>
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <strong>Proactive wellbeing visibility</strong>
                    <small>
                      Structured check-ins and voice signals help teams identify
                      meaningful changes.
                    </small>
                  </div>
                </li>
                <li>
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <strong>One scalable care layer</strong>
                    <small>
                      Consistent resident engagement that extends staff reach
                      across rooms, wings, and sites.
                    </small>
                  </div>
                </li>
              </ul>
            </div>
            <div className="portal-showcase">
              <div
                className="portal-tabs"
                role="tablist"
                aria-label="Care portal views"
              >
                {portalViews.map((view, index) => (
                  <button
                    className={activePortalView === index ? "active" : ""}
                    key={view.name}
                    onClick={() => setActivePortalView(index)}
                    role="tab"
                    type="button"
                    aria-selected={activePortalView === index}
                  >
                    {view.name}
                  </button>
                ))}
              </div>
              <div className="portal-window">
                <div className="portal-chrome">
                  <span />
                  <span />
                  <span />
                  <p>Amethyst Care Portal</p>
                </div>
                <div className="portal-screen" role="tabpanel">
                  <img
                    key={portalViews[activePortalView].src}
                    src={portalViews[activePortalView].src}
                    alt={`${portalViews[activePortalView].name} view in the Amethyst Care portal`}
                  />
                </div>
                <div className="portal-caption">
                  <span>
                    <Icon name="shield" size={17} />
                  </span>
                  <div>
                    <strong>{portalViews[activePortalView].name}</strong>
                    <small>{portalViews[activePortalView].description}</small>
                  </div>
                </div>
              </div>
              <div className="portal-device-badge">
                <img src="/amethyst-assets/device.png" alt="" />
                <div>
                  <strong>
                    From resident interaction to operational insight
                  </strong>
                  <small>One connected care engagement system</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section organizations" id="outcomes">
          <div className="container">
            <div className="org-grid">
              <div className="org-image">
                <img
                  src="https://images.unsplash.com/photo-1762955911235-adeb8838dcf1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"
                  alt="An older adult enjoying a quiet activity in a comfortable care setting"
                />
                <div className="image-note">
                  <strong>Human care remains essential.</strong>
                  <span>The Amethyst Care Companion helps it go further.</span>
                </div>
              </div>
              <div className="org-copy">
                <span className="section-kicker">
                  Operational and care outcomes
                </span>
                <h2>
                  Improve resident experience. Scale meaningful engagement.
                </h2>
                <p>
                  The Amethyst Care Companion supports better daily structure,
                  medication compliance, meal routines, motivation, and social
                  interaction—while helping organizations deliver more
                  consistent support at a predictable, scalable cost.
                </p>
                <div className="metric-row">
                  <div>
                    <strong>24/7</strong>
                    <span>Resident engagement opportunities</span>
                  </div>
                  <div>
                    <strong>8 weeks</strong>
                    <span>Research pilot evaluation</span>
                  </div>
                  <div>
                    <strong>Up to $4,390</strong>
                    <span>Potential annual savings per individual*</span>
                  </div>
                </div>
                <a className="button button-outline" href="/contact">
                  Build your pilot case <Icon name="arrow" size={18} />
                </a>
                <small className="metric-note">
                  *Deck estimate based on an approximately $100/month
                  subscription equivalent. Actual pricing and savings may vary.
                </small>
              </div>
            </div>
          </div>
        </section>

        <section className="section privacy" id="deployment">
          <div className="container privacy-grid">
            <div className="privacy-mark">
              <Icon name="calendar" size={36} />
              <span />
            </div>
            <div>
              <span className="section-kicker light">Simple deployment</span>
              <h2>
                From installation
                <br />
                to insight.
              </h2>
            </div>
            <div className="privacy-copy">
              <p>
                Start with a focused 90-day pilot. We provide the hardware,
                onboarding, seven-day support, and analytics needed to evaluate
                impact in your care environment.
              </p>
              <div className="privacy-points">
                <span>
                  <Icon name="check" size={15} /> Install devices
                </span>
                <span>
                  <Icon name="check" size={15} /> Configure resident profiles
                </span>
                <span>
                  <Icon name="check" size={15} /> Begin engagement
                </span>
                <span>
                  <Icon name="check" size={15} /> Monitor the dashboard
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section final-cta" id="contact">
          <div className="container cta-inner">
            <div className="cta-orb">
              <Icon name="spark" size={28} />
            </div>
            <span className="section-kicker">
              90-day pilot programs available
            </span>
            <h2>
              See what continuous engagement could change across your
              organization.
            </h2>
            <p>
              Evaluate the Amethyst Care Companion with your residents, your
              workflows, and the outcomes that matter to your team.
            </p>
            <div className="cta-actions">
              <a className="button" href="/contact">
                Start a pilot conversation <Icon name="arrow" size={18} />
              </a>
              <a className="button button-quiet" href="/contact">
                <Icon name="phone" size={18} /> Contact our team
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-top">
          <div className="footer-brand">
            <Logo />
            <p>AI voice technology for proactive senior care.</p>
          </div>
          <div className="footer-links">
            <strong>Solution</strong>
            <a href="#solution">Capabilities</a>
            <a href="#outcomes">Outcomes</a>
            <a href="#deployment">Deployment</a>
          </div>
          <div className="footer-links">
            <strong>Company</strong>
            <a href="/team">Our team</a>
            <a href="/contact">Contact</a>
          </div>
          <div className="footer-links">
            <strong>Organizations</strong>
            <a href="/contact">Hospitals</a>
            <a href="/contact">Senior living</a>
            <a href="/contact">Care providers</a>
          </div>
          <div className="footer-links">
            <strong>Get started</strong>
            <a href="/contact">90-day pilot</a>
            <a href="/contact">Contact us</a>
            <a href="#deployment">Implementation</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Amethyst Care. All rights reserved.</span>
          <div className="footer-legal">
            <a href="/terms-of-service">Terms of Service</a>
            <a href="/terms-of-use">Terms of Use</a>
            <a href="/privacy-policy">Privacy Policy</a>
          </div>
          <span>
            Helping care organizations extend the reach of human care.
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
