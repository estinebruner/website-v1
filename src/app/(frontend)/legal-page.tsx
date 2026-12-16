import Link from "next/link"
import type { ReactNode } from "react"
import type { LegalBlock, LegalDocument } from "./legal-content/types"
import SiteFooter from "./site-footer"
import SiteHeader from "./site-header"

const CONTACT_EMAIL = "info@amethystcare.ie"

function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

// Turns [label](/path), email addresses and web addresses into links.
function inline(text: string): ReactNode[] {
  const pattern = /\[([^\]]+)\]\((\/[^)\s]*)\)|([\w.+-]+@[\w-]+\.[\w.-]*[a-z])|(https?:\/\/[^\s,]+[^\s,.])/gi
  const out: ReactNode[] = []
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index))
    const [whole, label, path, email, url] = match
    const className = "font-medium text-indigo-800 underline underline-offset-4 hover:text-indigo-950"
    if (label && path) {
      out.push(<Link key={match.index} href={path} className={className}>{label}</Link>)
    } else if (email) {
      out.push(<a key={match.index} href={`mailto:${email}`} className={className}>{email}</a>)
    } else if (url) {
      out.push(<a key={match.index} href={url} className={className} rel="noopener noreferrer" target="_blank">{url}</a>)
    } else {
      out.push(whole)
    }
    last = match.index + whole.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

// Cell or definition text may contain bullet lines ("• ...") after a lead-in line.
function richText(text: string) {
  const lines = text.split("\n")
  const lead = lines.filter((line) => !line.startsWith("• "))
  const bullets = lines.filter((line) => line.startsWith("• ")).map((line) => line.slice(2))
  return (
    <>
      {lead.map((line, i) => <span key={i} className="block">{inline(line)}</span>)}
      {bullets.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {bullets.map((item, i) => <li key={i}>{inline(item)}</li>)}
        </ul>
      )}
    </>
  )
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.t) {
    case "h2":
      return (
        <h2 id={slug(block.text)} className="mt-14 scroll-mt-28 border-t border-indigo-100 pt-10 text-2xl font-medium leading-snug text-[#191c36] first:mt-0 first:border-t-0 first:pt-0">
          {block.text}
        </h2>
      )
    case "h3":
      return <h3 className="mt-8 text-lg font-semibold text-[#191c36]">{block.text}</h3>
    case "p":
      return <p className="mt-4 leading-relaxed text-slate-700">{inline(block.text)}</p>
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-slate-700 marker:text-indigo-400">
          {block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}
        </ul>
      )
    case "defs":
      return (
        <dl className="mt-5 divide-y divide-indigo-100 overflow-hidden rounded-xl border border-indigo-100">
          {block.items.map((item) => (
            <div key={item.term} className="grid gap-1 bg-white px-5 py-4 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6">
              <dt className="font-semibold text-[#191c36]">{item.term}{block.colon ? ":" : ""}</dt>
              <dd className="leading-relaxed text-slate-700">{richText(item.text)}</dd>
            </div>
          ))}
        </dl>
      )
    case "table":
      return (
        <div className="mt-5 overflow-x-auto rounded-xl border border-indigo-100">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-indigo-50 text-[#191c36]">
              <tr>{block.head.map((cell) => <th key={cell} scope="col" className="px-4 py-3 font-semibold sm:px-5">{cell}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-indigo-100 bg-white text-slate-700">
              {block.rows.map((row, r) => (
                <tr key={r}>{row.map((cell, c) => <td key={c} className="px-4 py-3 align-top leading-relaxed sm:px-5">{richText(cell)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case "clause":
      return (
        <div className={`mt-4 grid grid-cols-[3.25rem_1fr] gap-2 leading-relaxed text-slate-700 sm:grid-cols-[3.75rem_1fr] ${block.level > 1 ? "pl-6 sm:pl-14" : ""}`}>
          <span className="font-semibold tabular-nums text-indigo-800">{block.num}</span>
          <p>{inline(block.text)}</p>
        </div>
      )
  }
}

export default function LegalPage({ document }: { document: LegalDocument }) {
  const sections = document.blocks.filter((block): block is Extract<LegalBlock, { t: "h2" }> => block.t === "h2")
  const uppercaseHeadings = document.blocks.some((block) => block.t === "clause")

  return (
    <div className="legal-page">
      <SiteHeader />
      <main className="bg-gradient-to-b from-indigo-50 to-white pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div className="mx-auto w-[calc(100%-40px)] max-w-[860px]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-800">Amethyst Care legal</p>
          <h1 className="mt-4 text-4xl font-medium leading-tight tracking-tight text-[#191c36] lg:text-6xl">{document.title}</h1>
          <p className="mt-4 text-lg text-slate-600">{document.subtitle}</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
            {document.details.map((detail) => <li key={detail}>{inline(detail)}</li>)}
          </ul>

          <nav aria-labelledby="legal-contents" className="mt-10 rounded-2xl border border-indigo-100 bg-white p-6 lg:p-8">
            <h2 id="legal-contents" className="text-sm font-semibold uppercase tracking-[0.12em] text-[#191c36]">Contents</h2>
            <ol className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              {sections.map((section) => (
                <li key={section.text}>
                  <a href={`#${slug(section.text)}`} className={`text-indigo-800 underline-offset-4 hover:underline ${uppercaseHeadings ? "text-xs uppercase tracking-wide" : ""}`}>
                    {section.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className={`mt-12 rounded-2xl border border-indigo-100 bg-white p-6 sm:p-10 lg:p-12 ${uppercaseHeadings ? "[&_h2]:uppercase [&_h2]:tracking-wide [&_h2]:text-xl" : ""}`}>
            {document.blocks.map((block, i) => <Block key={i} block={block} />)}
          </article>

          <p className="mt-10 text-sm leading-relaxed text-slate-600">
            Questions about this document? Contact us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-indigo-800 underline underline-offset-4">{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
