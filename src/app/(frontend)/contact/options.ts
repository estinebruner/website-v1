// Shared by the contact form, its submit route, and every link to /contact.
// `value` is the stable ID sent to HubSpot (use it as the dropdown option's
// internal value there); `label` is what visitors and the email see.

export const inquiryTypes = [
  { value: "pilot", label: "Start a 90-day pilot" },
  { value: "demo", label: "Arrange a live demonstration" },
  { value: "case-study", label: "Request a full case study" },
  { value: "business-case", label: "Savings or business-case assessment" },
  { value: "integration", label: "Integration and privacy requirements" },
  { value: "partnership", label: "Partnership" },
  { value: "press", label: "Press or media" },
  { value: "other", label: "Something else" },
] as const

export const careSettings = [
  { value: "hospital", label: "Hospital or hospital at home" },
  { value: "senior-living", label: "Independent or assisted living" },
  { value: "homecare", label: "Homecare" },
  { value: "aging-services", label: "Community aging services" },
  { value: "research", label: "Research or academic" },
  { value: "other", label: "Other" },
] as const

export const caseStudies = {
  "ohio-living": "Ohio Living",
  "lake-county-council-on-aging": "Lake County Council on Aging",
  "trinity-college-dublin": "Trinity College Dublin",
} as const

export type InquiryType = (typeof inquiryTypes)[number]["value"]
export type CareSetting = (typeof careSettings)[number]["value"]
export type CaseStudy = keyof typeof caseStudies

export function labelFor(
  options: ReadonlyArray<{ value: string; label: string }>,
  value: string,
) {
  return options.find((option) => option.value === value)?.label
}

// Builds a /contact link that pre-selects the form, e.g.
// contactHref({ inquiry: "demo" }) -> "/contact?inquiry=demo#contact-form-title"
export function contactHref(params: {
  inquiry?: InquiryType
  setting?: CareSetting
  study?: CaseStudy
} = {}) {
  const search = new URLSearchParams()
  if (params.inquiry) search.set("inquiry", params.inquiry)
  if (params.setting) search.set("setting", params.setting)
  if (params.study) search.set("study", params.study)
  const query = search.toString()
  return `/contact${query ? `?${query}` : ""}#contact-form-title`
}
