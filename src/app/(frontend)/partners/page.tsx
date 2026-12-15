import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { contactHref } from "../contact/options"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

const partners = [
  {
    name: "Trinity College Dublin",
    image: "/amethyst-assets/partners/tcd-logo.png",
  },
  {
    name: "Enterprise Ireland",
    image: "/amethyst-assets/partners/enterprise-ireland.png",
  },
  {
    name: "EIT Health",
    image: "/amethyst-assets/partners/eit-health.png",
  },
  {
    name: "ADAPT Centre",
    image: "/amethyst-assets/partners/adapt-logo.png",
  },
  {
    name: "Ohio Living",
    image: "/amethyst-assets/partners/ohio-living.png",
  },
  {
    name: "RelateCare",
    image: "/amethyst-assets/partners/relate-care-logo.png",
  },
  {
    name: "Lake County Council on Aging",
    image: "/amethyst-assets/partners/lake-county-council-on-aging-logo.jpg",
  },
]

export const metadata: Metadata = {
  title: "Our partners | Amethyst Care",
  description:
    "Meet the care, research, and innovation organizations working alongside Amethyst Care.",
}

export default function PartnersPage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#191c36]">
      <SiteHeader />

      <main>
        <section className="border-b border-indigo-100 bg-[radial-gradient(circle_at_50%_0%,#e3e5ff_0%,#f5f6ff_42%,#ffffff_78%)] pb-20 pt-40 text-center lg:pb-28 lg:pt-48">
          <div className="container max-w-4xl">
            <span className="section-kicker">Collaboration</span>
            <h1 className="mx-auto mt-5 max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-0.04em] md:text-6xl lg:text-7xl">
              Our partners.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              We work with care, research, and innovation organizations that
              share our commitment to extending the reach of human care.
            </p>
          </div>
        </section>

        <section aria-labelledby="partner-logos-heading" className="py-16 lg:py-24">
          <div className="container">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 id="partner-logos-heading" className="text-3xl font-medium tracking-tight md:text-4xl">
                Working together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Partnerships across research, healthcare, aging services, and
                innovation help us learn, evaluate, and build responsibly.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {partners.map((partner) => (
                <article
                  key={partner.name}
                  className="flex h-44 w-full flex-col items-center justify-center gap-5 rounded-xl border border-indigo-100 bg-white p-7 shadow-[0_14px_40px_-30px_#373a94] sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
                >
                  <div className="relative h-20 w-full">
                    <Image
                      src={partner.image}
                      alt={`${partner.name} logo`}
                      fill
                      loading="eager"
                      sizes="(max-width: 639px) calc(100vw - 96px), (max-width: 1023px) calc(50vw - 80px), 240px"
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-center text-sm font-semibold text-slate-700">{partner.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#24264f] py-20 text-center text-white lg:py-24">
          <div className="container max-w-3xl">
            <span className="section-kicker light">Work with Amethyst Care</span>
            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight md:text-5xl">
              Want to become a partner?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
              Tell us about your organization and the opportunity you see to
              improve support between care contacts.
            </p>
            <Link
              href={contactHref({ inquiry: "partnership" })}
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#24264f] transition hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#24264f]"
            >
              Start a conversation <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
