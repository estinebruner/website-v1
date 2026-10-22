const DESTINATION_EMAIL = "info@amethystcare.ie"
const allowedInquiryTypes = new Set([
  "Pilot program",
  "Hospital partnership",
  "Senior living partnership",
  "Product information",
  "Research collaboration",
  "Other",
])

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

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>

    if (clean(body.website, 200)) {
      return Response.json({ message: "Thank you." })
    }

    const firstName = clean(body.firstName, 80)
    const lastName = clean(body.lastName, 80)
    const email = clean(body.email, 160).toLowerCase()
    const organization = clean(body.organization, 140)
    const role = clean(body.role, 120)
    const inquiryType = clean(body.inquiryType, 80)
    const message = clean(body.message, 3000)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (
      !firstName ||
      !lastName ||
      !emailPattern.test(email) ||
      !organization ||
      !message ||
      !allowedInquiryTypes.has(inquiryType)
    ) {
      return Response.json(
        {
          message:
            "Please complete all required fields with valid information.",
        },
        { status: 400 },
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const fromEmail = process.env.RESEND_FROM_EMAIL

    if (!apiKey || !fromEmail) {
      return Response.json(
        {
          message:
            "Email delivery is temporarily unavailable. Please email info@amethystcare.ie.",
        },
        { status: 503 },
      )
    }

    const safeName = `${escapeHtml(firstName)} ${escapeHtml(lastName)}`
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
      const providerError = await response.text()
      console.error("Resend contact delivery failed", response.status, providerError)
      return Response.json(
        {
          message:
            "We could not send your message. Please email info@amethystcare.ie.",
        },
        { status: 502 },
      )
    }

    return Response.json({ message: "Message sent." })
  } catch {
    return Response.json(
      { message: "We could not process your message. Please try again." },
      { status: 400 },
    )
  }
}
