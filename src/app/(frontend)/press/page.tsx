import type { Metadata } from "next"
import { getPressCoverage } from "@/lib/press"
import SiteHeader from "../site-header"
import SiteFooter from "../site-footer"
import PressFeed from "./press-feed"

export const metadata: Metadata = {
  title: "Press & Perspectives | Amethyst Care",
  description: "Explore Amethyst Care in the news, watch interviews, listen to podcasts, and follow our latest LinkedIn highlights.",
}

// Rebuild this page at most every 10 minutes; admin edits refresh it immediately.
export const revalidate = 600

export default async function PressPage() {
  const entries = await getPressCoverage()
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#191c36]">
      <SiteHeader />
      <main>
        <section className="border-b border-indigo-100 bg-[linear-gradient(120deg,#ffffff,#edf0ff)] pb-14 pt-36 lg:pb-20 lg:pt-44">
          <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1200px] gap-8 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-800">Amethyst Care in the conversation</p>
              <h1 className="mt-5 text-5xl font-medium leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">Press &<br /><span className="text-[#4c4fcb]">perspectives.</span></h1>
            </div>
            <p className="max-w-lg text-lg leading-relaxed text-slate-600">The stories, ideas, and conversations shaping our work. Discover Amethyst Care through independent coverage, interviews, and updates from our team.</p>
          </div>
        </section>
        <PressFeed entries={entries} />
        <section className="border-t border-indigo-100 bg-[#f4f5fc] py-14">
          <div className="mx-auto flex w-[calc(100%-40px)] max-w-[1200px] flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div><p className="text-xs font-bold uppercase tracking-widest text-indigo-800">For journalists & media</p><h2 className="mt-3 text-3xl font-medium">Let’s continue the conversation.</h2><p className="mt-3 text-base text-slate-600">For interviews, company information, or press inquiries, contact our team.</p></div>
            <a href="mailto:info@amethystcare.ie?subject=Press%20enquiry" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#4c4fcb] px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4">Contact our press team ↗</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
