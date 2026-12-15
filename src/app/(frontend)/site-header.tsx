import Image from "next/image"
import Link from "next/link"
import { contactHref } from "./contact/options"

const customerLinks = [
  { href: "/solutions/hospitals", label: "Hospitals & hospital at home" },
  {
    href: "/solutions/senior-living",
    label: "Independent & assisted living",
  },
  { href: "/solutions/homecare", label: "Homecare" },
]

function CustomerMenu({ mobile = false }: { mobile?: boolean }) {
  return (
    <details className={mobile ? "customer-menu mobile" : "customer-menu"}>
      <summary>Who We Support</summary>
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
          <Link href="/chatbot-demo">How It Works</Link>
          <CustomerMenu />
          <Link href="/partners">Our Partners</Link>
          <Link href="/case-studies">Case Studies</Link>
          <Link href="/team">About Us</Link>
          <Link href="/press">In the News</Link>
        </nav>

        <Link className="button button-small header-cta" href={contactHref({ inquiry: "pilot" })}>
          Start a pilot
        </Link>

        <details className="mobile-nav">
          <summary aria-label="Open navigation">
            <span />
            <span />
            <span />
          </summary>
          <div className="mobile-nav-panel">
            <Link href="/chatbot-demo">How It Works</Link>
            <CustomerMenu mobile />
            <Link href="/partners">Our Partners</Link>
            <Link href="/case-studies">Case Studies</Link>
            <Link href="/team">About Us</Link>
            <Link href="/press">In the News</Link>
            <Link className="button button-small" href={contactHref({ inquiry: "pilot" })}>
              Start a pilot
            </Link>
          </div>
        </details>
      </div>
    </header>
  )
}
