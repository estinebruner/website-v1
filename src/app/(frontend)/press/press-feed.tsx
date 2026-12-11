"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import type { PressCoverage } from "@/payload-types"

const types = [
  { value: "all", label: "All coverage" },
  { value: "article", label: "Articles" },
  { value: "video", label: "Videos" },
  { value: "podcast", label: "Podcasts" },
]
const container = "mx-auto w-[calc(100%-40px)] max-w-[1200px]"
const eyebrow = "text-xs font-bold uppercase tracking-[0.16em] text-indigo-800"
const focus = "focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-4"
const linkedin = "https://www.linkedin.com/company/amethyst-care/"
const initialArticleCount = 6
const articlePageSize = 6
const publicationThemes = [
  "border-indigo-200 bg-indigo-50 text-indigo-900",
  "border-violet-200 bg-violet-50 text-violet-900",
  "border-cyan-200 bg-cyan-50 text-cyan-950",
  "border-amber-200 bg-amber-50 text-amber-950",
  "border-rose-200 bg-rose-50 text-rose-950",
]
const publicationLogos: Record<string, { src: string; width: number; height: number }> = {
  "ADAPT Centre": { src: "/amethyst-assets/press-logos/adapt.png", width: 187, height: 160 },
  "Business Plus": { src: "/amethyst-assets/press-logos/business-plus.png", width: 600, height: 84 },
  "Business Post": { src: "/amethyst-assets/press-logos/business-post.png", width: 600, height: 155 },
  "Dealroom": { src: "/amethyst-assets/press-logos/dealroom.png", width: 600, height: 145 },
  "EIT Health Innovators Community": { src: "/amethyst-assets/press-logos/eit-health.png", width: 366, height: 160 },
  "InsTech.ie": { src: "/amethyst-assets/press-logos/instech.png", width: 425, height: 105 },
  "Irish Tech News": { src: "/amethyst-assets/press-logos/irish-tech-news.png", width: 600, height: 159 },
  "Pulse+IT": { src: "/amethyst-assets/press-logos/pulse-it.png", width: 600, height: 74 },
  "RTÉ": { src: "/amethyst-assets/press-logos/rte.png", width: 303, height: 160 },
  "Silicon Republic": { src: "/amethyst-assets/press-logos/silicon-republic.png", width: 490, height: 157 },
  "Techopia": { src: "/amethyst-assets/press-logos/techopia.png", width: 600, height: 155 },
  "The Anglo-Celt": { src: "/amethyst-assets/press-logos/anglo-celt.png", width: 600, height: 98 },
  "The Connaught Telegraph": { src: "/amethyst-assets/press-logos/connaught-telegraph.png", width: 600, height: 142 },
  "The Currency": { src: "/amethyst-assets/press-logos/currency.png", width: 212, height: 28 },
  "The Irish Times": { src: "/amethyst-assets/press-logos/irish-times.png", width: 600, height: 48 },
  "ThinkBusiness": { src: "/amethyst-assets/press-logos/thinkbusiness.png", width: 474, height: 106 },
  "Trinity College Dublin": { src: "/amethyst-assets/press-logos/tcd.png", width: 464, height: 122 },
  "Westmeath Independent": { src: "/amethyst-assets/press-logos/westmeath-independent.png", width: 600, height: 82 },
}
const spotlightImages: Record<string, { src: string; alt: string }> = {
  "Companion AI That Cares: Rebecca McManus on Supporting Older People at Home": {
    src: "/amethyst-assets/press/builders-in-health-podcast.jpg",
    alt: "Builders in Health podcast artwork featuring Rebecca McManus",
  },
  "Family challenges provided spur for founding of AI healthtech business": {
    src: "/amethyst-assets/press/business-post-feature.jpg",
    alt: "Rebecca McManus photographed for the Business Post",
  },
}

function Icon({ kind, className = "" }: { kind: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={`h-6 w-6 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {kind === "video" ? <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="m10 8 6 4-6 4Z" /></>
        : kind === "podcast" ? <><rect x="9" y="2" width="6" height="13" rx="3" /><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" /></>
          : kind === "linkedin" ? <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7M7 7h.01M11 17v-7m0 3c0-4 6-4 6 0v4" /></>
            : <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h8M8 15h3M8 18h6" /></>}
    </svg>
  )
}

function displayDate(value?: string | null) {
  if (!value || Number.isNaN(Date.parse(value))) return null
  return new Intl.DateTimeFormat("en-IE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value))
}

function publicationInitials(source: string) {
  const shortSource = source.replace(/^The\s+/i, "").trim()
  if (/^[A-ZÉ+]{2,5}$/.test(shortSource)) return shortSource
  return shortSource.split(/[\s·]+/).filter(Boolean).slice(0, 2).map(word => word[0]?.toUpperCase()).join("")
}

function PublicationLogo({ source, light = false }: { source: string; light?: boolean }) {
  const logo = publicationLogos[source]
  if (logo) {
    return (
      <span className={`inline-flex h-14 min-w-0 max-w-[13rem] items-center justify-center rounded-lg border bg-white px-4 py-2 ${light ? "border-white/25 shadow-sm" : "border-slate-200"}`}>
        <Image
          src={logo.src}
          alt={`${source} logo`}
          width={logo.width}
          height={logo.height}
          className="h-full w-auto max-w-full object-contain"
        />
      </span>
    )
  }
  const themeIndex = [...source].reduce((sum, character) => sum + character.charCodeAt(0), 0) % publicationThemes.length
  return (
    <span
      role="img"
      aria-label={`${source} publication logo`}
      className={`inline-flex min-w-0 items-center gap-3 rounded-lg border px-3 py-2 ${light ? "border-white/20 bg-white/10 text-white" : publicationThemes[themeIndex]}`}
    >
      <span aria-hidden="true" className={`grid h-8 min-w-8 place-items-center rounded-md px-1.5 text-[0.65rem] font-black tracking-[-0.02em] ${light ? "bg-white text-indigo-950" : "bg-white/90 shadow-sm"}`}>
        {publicationInitials(source)}
      </span>
      <span aria-hidden="true" className="truncate text-xs font-bold tracking-tight">{source}</span>
    </span>
  )
}

function ExternalLink({ entry, children, className = "" }: { entry: PressCoverage; children: React.ReactNode; className?: string }) {
  let valid = false
  try { valid = new URL(entry.link).protocol === "https:" } catch { /* Render safely if legacy content is invalid. */ }
  if (!valid) return <div className={className}>{children}</div>
  return <a href={entry.link} target="_blank" rel="noopener noreferrer" className={`${className} ${focus}`} aria-label={`${entry.title} — opens on ${entry.source} in a new tab`}>{children}</a>
}

function Source({ entry, light = false }: { entry: PressCoverage; light?: boolean }) {
  const date = displayDate(entry.publicationDate)
  return <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold ${light ? "text-slate-200" : "text-slate-600"}`}><span>{entry.source}</span>{date && <><span aria-hidden="true">/</span><time dateTime={entry.publicationDate!}>{date}</time></>}</p>
}

function ArticleCard({ entry }: { entry: PressCoverage }) {
  return (
    <article className="min-w-0">
      <ExternalLink entry={entry} className="group flex h-full flex-col rounded-xl border border-indigo-100 bg-white p-7 transition hover:border-indigo-400 hover:shadow-lg">
        <div className="mb-6 flex items-start justify-between gap-4"><PublicationLogo source={entry.source} /><span aria-hidden="true" className="pt-2 text-xl text-indigo-700">↗</span></div>
        <Source entry={entry} />
        <h3 className="mt-4 text-2xl font-medium leading-tight group-hover:text-indigo-800">{entry.title}</h3>
        {entry.summary && <p className="mt-4 text-sm leading-relaxed text-slate-600">{entry.summary}</p>}
        <p className="mt-auto pt-7 text-sm font-semibold text-indigo-800">Read the story <span aria-hidden="true">→</span></p>
      </ExternalLink>
    </article>
  )
}

function MediaCard({ entry }: { entry: PressCoverage }) {
  const video = entry.mediaType === "video"
  return (
    <article className="min-w-0">
      <ExternalLink entry={entry} className="group block h-full overflow-hidden rounded-xl border border-indigo-100 bg-white transition hover:shadow-xl">
        <div className={`relative flex h-48 items-center justify-center overflow-hidden p-7 ${video ? "bg-[linear-gradient(130deg,#292c62,#6265cc)]" : "bg-[#edf0fc]"}`}>
          <span aria-hidden="true" className={`absolute -right-8 -top-16 h-56 w-56 rounded-full border-[24px] ${video ? "border-indigo-300/20" : "border-indigo-200/50"}`} />
          <span className={`relative grid h-16 w-16 place-items-center rounded-full transition group-hover:scale-110 ${video ? "bg-white text-indigo-800" : "bg-indigo-800 text-white"}`}><Icon kind={entry.mediaType} /></span>
          <span className={`absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-widest ${video ? "text-white" : "text-indigo-900"}`}>{video ? "Watch the conversation" : "Listen to the conversation"}</span>
          <span className={`absolute bottom-5 right-6 text-lg ${video ? "text-white" : "text-indigo-900"}`} aria-hidden="true">↗</span>
        </div>
        <div className="p-7"><Source entry={entry} /><h3 className="mt-4 text-2xl font-medium leading-tight">{entry.title}</h3>{entry.summary && <p className="mt-4 text-sm leading-relaxed text-slate-600">{entry.summary}</p>}<p className="mt-6 text-sm font-semibold text-indigo-800">{video ? "Watch on YouTube" : "Listen to the episode"} →</p></div>
      </ExternalLink>
    </article>
  )
}

export default function PressFeed({ entries }: { entries: PressCoverage[] }) {
  const [filter, setFilter] = useState("all")
  const [query, setQuery] = useState("")
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [visibleArticleCount, setVisibleArticleCount] = useState(initialArticleCount)
  useEffect(() => {
    setSpotlightIndex(0)
    setVisibleArticleCount(initialArticleCount)
  }, [filter, query])
  const search = query.trim().toLowerCase()
  const filtered = entries.filter(entry =>
    (filter === "all" || entry.mediaType === filter) &&
    `${entry.title} ${entry.source} ${entry.summary ?? ""}`.toLowerCase().includes(search),
  )
  const articles = filtered.filter(entry => entry.mediaType === "article")
  const featured = filtered.filter(entry => entry.featured && entry.mediaType !== "linkedin")
  const spotlight = featured.length > 0 ? featured[spotlightIndex % featured.length] : null
  const spotlightImage = spotlight ? spotlightImages[spotlight.title] : undefined
  const featuredIds = new Set(featured.map(entry => entry.id))
  const remaining = articles.filter(entry => !featuredIds.has(entry.id))
  const visibleArticles = remaining.slice(0, visibleArticleCount)
  const hiddenArticleCount = Math.max(remaining.length - visibleArticles.length, 0)
  const videos = filtered.filter(entry => entry.mediaType === "video")
  const podcasts = filtered.filter(entry => entry.mediaType === "podcast")
  const posts = filtered.filter(entry => entry.mediaType === "linkedin")
  const showSocial = filter === "all" || filter === "linkedin"

  return (
    <>
      <div className="border-b border-slate-200 bg-white py-6">
        <div className={`${container} flex flex-col justify-between gap-5 lg:flex-row lg:items-center`}>
          <div role="group" aria-label="Filter press by media type" className="flex flex-wrap gap-2">
            {types.map(type => {
              const count = type.value === "all" ? entries.length : entries.filter(item => item.mediaType === type.value).length
              return <button key={type.value} aria-pressed={filter === type.value} onClick={() => setFilter(type.value)} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${focus} ${filter === type.value ? "bg-[#373a94] text-white" : "bg-slate-50 text-slate-600 hover:bg-indigo-50"}`}>{type.label}<span className={`text-xs ${filter === type.value ? "text-indigo-100" : "text-slate-600"}`}>{count}</span></button>
            })}
          </div>
          <label className="relative block min-w-0 lg:w-60"><span className="sr-only">Search press coverage</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search stories or sources" className={`min-h-11 w-full rounded-md border border-slate-300 bg-white px-4 text-sm text-slate-800 placeholder:text-slate-600 ${focus}`} /></label>
        </div>
      </div>
      <div aria-live="polite" className={`${container} pt-6 text-sm text-slate-600`}>{filtered.length} {filtered.length === 1 ? "feature" : "features"}{search ? ` matching “${query.trim()}”` : " in our curated archive"}</div>

      {spotlight && (
        <section className={`${container} pb-6 pt-8`} aria-label="Highlighted press stories" aria-roledescription="carousel">
          <div className="overflow-hidden rounded-xl bg-[#24264f] text-white">
            <div role="group" aria-roledescription="slide" aria-label={`${spotlightIndex % featured.length + 1} of ${featured.length}`}>
              <ExternalLink entry={spotlight} className={`group grid ${spotlightImage ? "lg:grid-cols-[.9fr_1.1fr]" : "lg:grid-cols-[.7fr_1.3fr]"}`}>
                {spotlightImage ? (
                  <div className="relative aspect-[16/9] min-h-52 overflow-hidden border-b border-indigo-300/20 lg:aspect-auto lg:min-h-0 lg:border-b-0 lg:border-r">
                    <Image
                      src={spotlightImage.src}
                      alt={spotlightImage.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1023px) calc(100vw - 40px), 45vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </div>
                ) : (
                  <div className="relative flex min-h-52 flex-col justify-between overflow-hidden border-b border-indigo-300/20 bg-[linear-gradient(145deg,#373a94,#5155bd)] p-8 lg:border-b-0 lg:border-r lg:p-10">
                    <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-indigo-100">{spotlight.mediaType === "podcast" ? "Featured podcast" : "In the spotlight"}</span>
                    <span className="relative mt-8 self-start"><PublicationLogo source={spotlight.source} light /></span>
                    <span aria-hidden="true" className="absolute -right-14 top-10 h-56 w-56 rounded-full border-[32px] border-indigo-200/10" />
                  </div>
                )}
                <div className="min-w-0 p-8 lg:p-10"><Source entry={spotlight} light /><h2 className="mt-5 max-w-2xl text-3xl font-medium leading-tight tracking-tight lg:text-4xl">{spotlight.title}</h2>{spotlight.summary && <p className="mt-5 text-base leading-relaxed text-slate-200">{spotlight.summary}</p>}<span className="mt-7 inline-flex min-h-11 items-center gap-5 text-sm font-semibold">{spotlight.mediaType === "podcast" ? "Listen on Spotify" : spotlight.mediaType === "video" ? "Watch the feature" : "Read the feature"} <span aria-hidden="true">↗</span></span></div>
              </ExternalLink>
            </div>
            {featured.length > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4 lg:px-10">
                <p className="text-xs font-semibold text-indigo-100">{spotlightIndex % featured.length + 1} of {featured.length} highlighted stories</p>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setSpotlightIndex(index => (index - 1 + featured.length) % featured.length)} aria-label="Show previous highlighted story" className={`grid min-h-11 min-w-11 place-items-center rounded-full border border-white/20 text-lg transition hover:bg-white/10 ${focus}`}>←</button>
                  <div className="flex gap-2 px-2" aria-label="Choose a highlighted article">
                    {featured.map((entry, index) => (
                      <button key={entry.id} type="button" onClick={() => setSpotlightIndex(index)} aria-label={`Show highlighted story ${index + 1}: ${entry.title}`} aria-current={index === spotlightIndex % featured.length ? "true" : undefined} className={`h-2.5 w-2.5 rounded-full transition ${index === spotlightIndex % featured.length ? "bg-white" : "bg-white/35 hover:bg-white/60"} ${focus}`} />
                    ))}
                  </div>
                  <button type="button" onClick={() => setSpotlightIndex(index => (index + 1) % featured.length)} aria-label="Show next highlighted story" className={`grid min-h-11 min-w-11 place-items-center rounded-full border border-white/20 text-lg transition hover:bg-white/10 ${focus}`}>→</button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {remaining.length > 0 && (
        <section className={`${container} py-14`} aria-labelledby="articles-heading">
          <div className="mb-8 flex items-end justify-between gap-5"><div><p className={eyebrow}>Read</p><h2 id="articles-heading" className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">In the news.</h2></div><span className="text-sm text-slate-600">Independent perspectives</span></div>
          <div id="recent-articles-grid" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visibleArticles.map(entry => <ArticleCard key={entry.id} entry={entry} />)}</div>
          {hiddenArticleCount > 0 && (
            <div className="mt-10 flex justify-center">
              <button type="button" onClick={() => setVisibleArticleCount(count => count + articlePageSize)} aria-controls="recent-articles-grid" className={`inline-flex min-h-12 items-center gap-3 rounded-md border border-indigo-200 bg-white px-6 py-3 text-sm font-semibold text-indigo-900 transition hover:border-indigo-400 hover:bg-indigo-50 ${focus}`}>
                Load more articles <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">{Math.min(articlePageSize, hiddenArticleCount)} more</span>
              </button>
            </div>
          )}
          <p className="mt-6 text-xs leading-relaxed text-slate-600">Features open on the original publication’s website. Some publications may require a subscription. Headlines and descriptions may be paraphrased.</p>
        </section>
      )}

      {(videos.length > 0 || podcasts.length > 0) && (
        <section className="bg-[#f3f4fc] py-16 lg:py-20">
          <div className={container}>
            <p className={eyebrow}>Watch & listen</p><h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">The people behind the progress.</h2><p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">Longer conversations about building Amethyst Care, the research behind it, and the future of connected care.</p>
            <div className="mt-10 grid gap-12 lg:grid-cols-2">
              {videos.length > 0 && <div className="min-w-0"><div className="mb-5 flex items-center gap-3 text-indigo-900"><Icon kind="video" /><h3 className="text-xl font-semibold">Video interviews</h3></div><div className="grid gap-5">{videos.map(entry => <MediaCard key={entry.id} entry={entry} />)}</div></div>}
              {podcasts.length > 0 && <div className="min-w-0"><div className="mb-5 flex items-center gap-3 text-indigo-900"><Icon kind="podcast" /><h3 className="text-xl font-semibold">On the podcast</h3></div><div className="grid gap-5">{podcasts.map(entry => <MediaCard key={entry.id} entry={entry} />)}</div></div>}
            </div>
            <p className="mt-7 text-xs text-slate-600">Watch and listen on the original platforms. No third-party media player loads until you choose to visit it.</p>
          </div>
        </section>
      )}

      {showSocial && (
        <section className={`${container} py-16 lg:py-24`} aria-labelledby="linkedin-heading">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div><p className={eyebrow}>From our network</p><h2 id="linkedin-heading" className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">Keep up with<br />Amethyst Care.</h2><p className="mt-5 text-base leading-relaxed text-slate-600">Company updates, ideas worth sharing, and conversations from our community. Visit our LinkedIn page for our latest posts and reposts.</p><a href={linkedin} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#0a66c2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#004182] ${focus}`}><Icon kind="linkedin" />Follow us on LinkedIn ↗</a></div>
            <div className="min-w-0">
              {posts.length > 0 ? <div className="grid gap-4">{posts.map(entry => <ExternalLink key={entry.id} entry={entry} className="block rounded-xl border border-blue-100 bg-[#f5f9ff] p-7"><div className="flex items-center gap-3 text-[#0a66c2]"><Icon kind="linkedin" /><span className="text-xs font-semibold uppercase tracking-widest">{entry.linkedinKind === "repost" ? "From our reposts" : "From our team"}</span></div><h3 className="mt-5 text-xl font-medium">{entry.title}</h3>{entry.summary && <p className="mt-3 text-sm leading-relaxed text-slate-600">{entry.summary}</p>}<div className="mt-5"><Source entry={entry} /></div><p className="mt-5 text-sm font-semibold text-[#0a66c2]">View on LinkedIn ↗</p></ExternalLink>)}</div>
                : <a href={linkedin} target="_blank" rel="noopener noreferrer" className={`group flex h-full min-h-64 flex-col justify-between rounded-xl border border-blue-100 bg-[linear-gradient(120deg,#f0f5ff,#f8faff)] p-8 ${focus}`}><div className="flex items-start justify-between"><span className="grid h-14 w-14 place-items-center rounded-lg bg-[#0a66c2] text-white"><Icon kind="linkedin" /></span><span aria-hidden="true" className="text-2xl text-[#0a66c2]">↗</span></div><div><h3 className="mt-6 text-2xl font-medium">Amethyst Care on LinkedIn</h3><p className="mt-3 text-base leading-relaxed text-slate-600">See what’s new, explore our recent updates, and join the conversation.</p><p className="mt-5 text-sm font-semibold text-[#0a66c2]">Visit the company feed →</p></div></a>}
              <p className="mt-4 text-xs leading-relaxed text-slate-600">Selected highlights are curated by our team, not automatically synced. LinkedIn may ask you to sign in.</p>
            </div>
          </div>
        </section>
      )}

      {filtered.length === 0 && (filter !== "linkedin" || search) && (
        <div className={`${container} py-16 text-center`}><h2 className="text-2xl font-medium">No matching features yet.</h2><p className="mt-3 text-base text-slate-600">Try another media type or a broader search.</p><button onClick={() => { setFilter("all"); setQuery("") }} className={`mt-5 min-h-11 rounded-md border border-indigo-200 px-5 text-sm font-semibold text-indigo-900 ${focus}`}>Reset filters</button></div>
      )}
    </>
  )
}
