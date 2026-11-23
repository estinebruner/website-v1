import Image from "next/image"
import Link from "next/link"

export default function SiteFooter() {
  return (
    <footer>
      <div className="container footer-top">
        <div className="footer-brand">
          <Link className="logo" href="/" aria-label="Amethyst Care home">
            <Image
              src="/amethyst-assets/amethyst-logo.png"
              alt=""
              width={35}
              height={32}
            />
            <span>Amethyst Care</span>
          </Link>
          <p>AI voice technology for proactive senior care.</p>
        </div>
        <div className="footer-links">
          <strong>Who we support</strong>
          <Link href="/solutions/hospitals">Hospitals</Link>
          <Link href="/solutions/senior-living">Senior living</Link>
          <Link href="/solutions/homecare">Homecare</Link>
          <Link href="/solutions/hospital-at-home">Hospital at home</Link>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <Link href="/case-studies">Case studies</Link>
          <Link href="/chatbot-demo">Chatbot demo</Link>
          <Link href="/team">Our team</Link>
          <Link href="/contact">Contact us</Link>
        </div>
        <div className="footer-links">
          <strong>Current customers</strong>
          <a
            href="https://dashboard.amethystcareai.com/login"
            target="_blank"
            rel="noreferrer"
          >
            Sign in to the portal
          </a>
          <a href="mailto:info@amethystcare.ie">Customer support</a>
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
  )
}
