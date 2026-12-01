import type { Metadata } from "next"
import Link from "next/link"
import SiteFooter from "../site-footer"
import SiteHeader from "../site-header"

export const metadata: Metadata = {
  title: "Our AI Companion | Amethyst Care",
  description:
    "Preview the conversational experience behind the Amethyst Care Companion.",
}

export default function ChatbotDemoPage() {
  return (
    <div className="inner-page">
      <SiteHeader />
      <main className="demo-main">
        <section className="demo-copy">
          <span className="section-kicker">Conversation preview</span>
          <h1>Experience care support that feels natural.</h1>
          <p>
            This preview shows how the Amethyst Care Companion can guide daily
            routines with calm, clear conversation. The live chatbot connection
            can be integrated here when your team is ready.
          </p>
          <div className="demo-points">
            <div>
              <span>01</span>
              <p>
                Accessible, screen-free interactions designed for older adults.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                Personalised prompts for medication, meals, and appointments.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>Escalation-ready conversations aligned to care workflows.</p>
            </div>
          </div>
          <Link className="text-link" href="/contact">
            Discuss a live demo <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section
          className="chat-preview"
          aria-label="Chatbot conversation preview"
        >
          <div className="chat-header">
            <div className="chat-avatar" aria-hidden="true">
              A
            </div>
            <div>
              <strong>Amethyst Care Companion</strong>
              <span>
                <i /> Preview mode
              </span>
            </div>
          </div>
          <div className="chat-thread">
            <p className="chat-date">Today, 9:00 AM</p>
            <div className="chat-message bot">
              Good morning, Margaret. How are you feeling today?
            </div>
            <div className="chat-message user">
              I&apos;m doing well, thank you.
            </div>
            <div className="chat-message bot">
              I&apos;m glad to hear that. It&apos;s time for your morning
              medication. Would you like me to remind you again after breakfast?
            </div>
            <div className="chat-message user">Yes, in about 30 minutes.</div>
            <div className="chat-message bot">
              Of course. I&apos;ll remind you at 9:30. Is there anything else
              you&apos;d like help with this morning?
            </div>
          </div>
          <div className="chat-suggestions" aria-hidden="true">
            <span>What&apos;s on today?</span>
            <span>Call my care team</span>
          </div>
          <div className="chat-composer">
            <input
              aria-label="Chat message"
              placeholder="Live chatbot integration coming soon"
              disabled
            />
            <button type="button" disabled aria-label="Send message">
              ↑
            </button>
          </div>
          <p className="demo-disclaimer">
            Demonstration only. Not a medical device or emergency service.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
