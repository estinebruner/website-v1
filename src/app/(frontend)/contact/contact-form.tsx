"use client"

import { FormEvent, useState } from "react"

type FormStatus = "idle" | "submitting" | "success" | "error"

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    setMessage("")

    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    try {
      const response = await fetch("/contact/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const result = (await response.json()) as { message?: string }

      if (!response.ok) {
        throw new Error(result.message || "We could not send your message.")
      }

      form.reset()
      setStatus("success")
      setMessage("Thank you. Our team will be in touch shortly.")
    } catch (error) {
      setStatus("error")
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not send your message. Please email info@amethystcare.ie.",
      )
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label>
          <span>First name</span>
          <input
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={80}
            required
          />
        </label>
        <label>
          <span>Last name</span>
          <input
            name="lastName"
            type="text"
            autoComplete="family-name"
            maxLength={80}
            required
          />
        </label>
      </div>

      <label>
        <span>Work email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={160}
          required
        />
      </label>

      <div className="contact-form-row">
        <label>
          <span>Organization</span>
          <input
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={140}
            required
          />
        </label>
        <label>
          <span>Role</span>
          <input
            name="role"
            type="text"
            autoComplete="organization-title"
            maxLength={120}
          />
        </label>
      </div>

      <label>
        <span>How can we help?</span>
        <select name="inquiryType" defaultValue="Pilot program" required>
          <option>Pilot program</option>
          <option>Hospital partnership</option>
          <option>Senior living partnership</option>
          <option>Product information</option>
          <option>Research collaboration</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        <span>Tell us about your organization and goals</span>
        <textarea name="message" rows={6} maxLength={3000} required />
      </label>

      <label className="contact-honeypot" aria-hidden="true">
        <span>Website</span>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <button
        className="button contact-submit"
        type="submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send message"}
        {status !== "submitting" && <span aria-hidden="true">→</span>}
      </button>

      {message && (
        <p className={`contact-form-status ${status}`} role="status">
          {message}
        </p>
      )}
    </form>
  )
}
