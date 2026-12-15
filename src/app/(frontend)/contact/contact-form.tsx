"use client"

import { FormEvent, useEffect, useState } from "react"
import {
  careSettings,
  caseStudies,
  inquiryTypes,
  labelFor,
  type CaseStudy,
} from "./options"

type FormStatus = "idle" | "submitting" | "success" | "error"

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [message, setMessage] = useState("")
  const [inquiryType, setInquiryType] = useState("")
  const [careSetting, setCareSetting] = useState("")
  const [details, setDetails] = useState("")

  // Pre-fill from links such as /contact?inquiry=demo&setting=homecare
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const inquiry = params.get("inquiry") ?? ""
    const setting = params.get("setting") ?? ""
    const study = params.get("study") ?? ""

    if (labelFor(inquiryTypes, inquiry)) setInquiryType(inquiry)
    if (labelFor(careSettings, setting)) setCareSetting(setting)
    if (study in caseStudies) {
      setDetails(
        `I'd like to receive the full ${caseStudies[study as CaseStudy]} case study.\n\n`,
      )
    }
  }, [])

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
      setInquiryType("")
      setCareSetting("")
      setDetails("")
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

      <div className="contact-form-row">
        <label>
          <span>How can we help?</span>
          <select
            name="inquiryType"
            value={inquiryType}
            onChange={(event) => setInquiryType(event.target.value)}
            required
          >
            <option value="" disabled>
              Select a topic
            </option>
            {inquiryTypes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Care setting</span>
          <select
            name="careSetting"
            value={careSetting}
            onChange={(event) => setCareSetting(event.target.value)}
            required
          >
            <option value="" disabled>
              Select your setting
            </option>
            {careSettings.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        <span>Tell us about your organization and goals</span>
        <textarea
          name="message"
          rows={6}
          maxLength={3000}
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          required
        />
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
