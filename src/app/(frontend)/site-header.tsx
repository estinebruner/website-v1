import Image from "next/image"
import Link from "next/link"

const customerLinks = [
  { href: "/solutions/hospitals", label: "Hospitals" },
  {
    href: "/solutions/senior-living",
    label: "Independent & assisted living",
  },
  { href: "/solutions/homecare", label: "Homecare" },
  { href: "/solutions/hospital-at-home", label: "Hospital at home" },
]

function CustomerMenu({ mobile = false }: { mobile?: boolean }) {
  return (
    <details className={mobile ? "customer-menu mobile" : "customer-menu"}>
      <summary>Who we support</summary>
      <div className="customer-menu-panel">
        {customerLinks.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </details>
  )
}

export default function SiteHeader() {
  return (
    <header className="site-header shared-header">
      <div className="nav-wrap">
        <Link className="logo" href="/" aria-label="Amethyst Care home">
          <Image
            src="/amethyst-assets/amethyst-logo.png"
            alt=""
            width={35}
            height={32}
          />
          <span>Amethyst Care</span>
        </Link>

        <nav className="primary-nav" aria-label="Main navigation">
          <CustomerMenu />
          <Link href="/case-studies">Case studies</Link>
          <Link href="/chatbot-demo">Chatbot demo</Link>
          <Link href="/team">Team</Link>
          <a
            className="portal-nav-link"
            href="https://dashboard.amethystcareai.com/login"
            target="_blank"
            rel="noreferrer"
          >
            Customer portal
          </a>
        </nav>

        <Link className="button button-small header-cta" href="/contact">
          Start a pilot
        </Link>

        <details className="mobile-nav">
          <summary aria-label="Open navigation">
            <span />
            <span />
            <span />
          </summary>
          <div className="mobile-nav-panel">
            <CustomerMenu mobile />
            <Link href="/case-studies">Case studies</Link>
            <Link href="/chatbot-demo">Chatbot demo</Link>
            <Link href="/team">Team</Link>
            <a
              href="https://dashboard.amethystcareai.com/login"
              target="_blank"
              rel="noreferrer"
            >
              Customer portal
            </a>
            <Link className="button button-small" href="/contact">
              Start a pilot
            </Link>
          </div>
        </details>
      </div>
    </header>
  )
}
