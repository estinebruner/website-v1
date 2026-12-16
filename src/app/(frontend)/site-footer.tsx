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
          <p>Connected engagement. Better-informed care.</p>
        </div>
        <div className="footer-links">
          <strong>Who We Support</strong>
          <Link href="/solutions/hospitals">Hospitals & hospital at home</Link>
          <Link href="/solutions/senior-living">Senior living</Link>
          <Link href="/solutions/homecare">Homecare</Link>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <Link href="/chatbot-demo">How It Works</Link>
          <Link href="/case-studies">Case Studies</Link>
          <Link href="/press">In the News</Link>
        </div>
        <div className="footer-links">
          <strong>Company</strong>
          <Link href="/team">About Us</Link>
          <Link href="/partners">Our Partners</Link>
          <Link href="/contact">Contact us</Link>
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
