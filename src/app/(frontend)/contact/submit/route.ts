// src/app/(frontend)/contact/submit/route.ts
//
// Contact form handler: sends each inquiry to HubSpot (creates/updates the
// contact) AND emails info@amethystcare.ie via Resend. The visitor sees
// success if at least one of the two succeeds.

import { inquiryTypes, labelFor } from "../options"

const DESTINATION_EMAIL = "info@amethystcare.ie"

// HubSpot contact form (the account is EU-hosted, so it uses the eu1 API host)
const HUBSPOT_PORTAL_ID = "149964245"
const HUBSPOT_FORM_GUID = "824e8b0c-0a7b-48cf-8b57-d11714d99a5e"
const HUBSPOT_FORMS_HOST = "api-eu1.hsforms.com"

type ContactSubmission = {
  firstName: string
  lastName: string
  email: string
  organization: string
  role: string
  inquiryType: string
  message: string
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

function readCookie(request: Request, name: string) {
  const cookies = request.headers.get("cookie") ?? ""
  for (const part of cookies.split(";")) {
    const [key, ...rest] = part.trim().split("=")
    if (key === name) return decodeURIComponent(rest.join("="))
  }
  return undefined
}

// ---------- HubSpot ----------

async function sendToHubSpot(request: Request, data: ContactSubmission) {
  // These IDs are public (they appear in HubSpot's embed code). Environment
  // variables can override them, e.g. to point a preview at a test form.
  const portalId = process.env.HUBSPOT_PORTAL_ID || HUBSPOT_PORTAL_ID
  const formGuid = process.env.HUBSPOT_FORM_GUID || HUBSPOT_FORM_GUID
  const apiHost = process.env.HUBSPOT_FORMS_HOST || HUBSPOT_FORMS_HOST
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://amethystcare.ie"

  // Set by the HubSpot tracking code; links the submission to the visitor's
  // page-view history. Optional.
  const hutk = readCookie(request, "hubspotutk")
  const ipAddress = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()

  const fields = [
    { objectTypeId: "0-1", name: "firstname", value: data.firstName },
    { objectTypeId: "0-1", name: "lastname", value: data.lastName },
    { objectTypeId: "0-1", name: "email", value: data.email },
    { objectTypeId: "0-1", name: "company", value: data.organization },
    { objectTypeId: "0-1", name: "jobtitle", value: data.role },
    { objectTypeId: "0-1", name: "inquiry_type", value: data.inquiryType },
    { objectTypeId: "0-1", name: "message", value: data.message },
  ].filter((field) => field.value)

  try {
    const response = await fetch(
      `https://${apiHost}/submissions/v3/integration/submit/${portalId}/${formGuid}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submittedAt: Date.now(),
          fields,
          context: {
            ...(hutk ? { hutk } : {}),
            ...(ipAddress ? { ipAddress } : {}),
            pageUri: `${siteUrl}/contact`,
            pageName: "Contact Amethyst Care",
          },
        }),
      },
    )

    if (!response.ok) {
      console.error(
        "HubSpot contact submission failed",
        response.status,
        await response.text(),
      )
      return false
    }
    return true
  } catch (error) {
    console.error("HubSpot contact submission error", error)
    return false
  }
}

// ---------- Email (Resend) ----------

async function sendEmail(data: ContactSubmission) {
  const apiKey = process.env.RESEND_API_KEY
  const fromEmail = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !fromEmail) return false

  const { firstName, lastName, email, organization, role, message } = data
  const inquiryType = labelFor(inquiryTypes, data.inquiryType) ?? data.inquiryType
  const safeName = `${escapeHtml(firstName)} ${escapeHtml(lastName)}`

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [DESTINATION_EMAIL],
        reply_to: email,
        subject: `Amethyst Care inquiry: ${inquiryType} — ${organization}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#191a2b;line-height:1.6;max-width:680px">
            <h1 style="font-size:24px">New Amethyst Care website inquiry</h1>
            <p><strong>Inquiry:</strong> ${escapeHtml(inquiryType)}</p>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Organization:</strong> ${escapeHtml(organization)}</p>
            <p><strong>Role:</strong> ${escapeHtml(role) || "Not provided"}</p>
            <hr style="border:0;border-top:1px solid #e5e7ff;margin:24px 0" />
            <p><strong>Message</strong></p>
            <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      console.error(
        "Resend contact delivery failed",
        response.status,
        await response.text(),
      )
      return false
    }
    return true
  } catch (error) {
    console.error("Resend contact delivery error", error)
    return false
  }
}

// ---------- Handler ----------

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json(
      { message: "We could not process your message. Please try again." },
      { status: 400 },
    )
  }

  // Honeypot: bots fill the hidden "website" field
  if (clean(body.website, 200)) {
    return Response.json({ message: "Thank you." })
  }

  const data: ContactSubmission = {
    firstName: clean(body.firstName, 80),
    lastName: clean(body.lastName, 80),
    email: clean(body.email, 160).toLowerCase(),
    organization: clean(body.organization, 140),
    role: clean(body.role, 120),
    inquiryType: clean(body.inquiryType, 40),
    message: clean(body.message, 3000),
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (
    !data.firstName ||
    !data.lastName ||
    !emailPattern.test(data.email) ||
    !data.organization ||
    !data.message ||
    !labelFor(inquiryTypes, data.inquiryType)
  ) {
    return Response.json(
      { message: "Please complete all required fields with valid information." },
      { status: 400 },
    )
  }

  const [hubspotOk, emailOk] = await Promise.all([
    sendToHubSpot(request, data),
    sendEmail(data),
  ])

  if (!hubspotOk && !emailOk) {
    return Response.json(
      {
        message:
          "We could not send your message. Please email info@amethystcare.ie.",
      },
      { status: 502 },
    )
  }

  return Response.json({ message: "Message sent." })
}
