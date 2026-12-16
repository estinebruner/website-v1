"use client"

import { FormEvent, useEffect, useRef, useState } from "react"

// A simple, self-contained demo of the Amethyst Care Companion.
// Replies are pre-written and chosen by keyword. Nothing typed here is sent
// to a server, stored, or shared: there are no network requests.

type Message = { from: "companion" | "visitor"; text: string }

const MAX_INPUT = 200
const MAX_MESSAGES = 40

const greeting: Message = {
  from: "companion",
  text: "Good morning! I’m your Amethyst Care Companion. How are you feeling today?",
}

const suggestions = [
  "What’s my plan for today?",
  "Remind me about my medication",
  "I’ve taken my medication",
  "I’m feeling a bit lonely",
]

const rules: Array<{ match: RegExp; reply: string }> = [
  {
    match: /\b(emergency|ambulance|911|999|112|fell|fallen|can'?t breathe|chest pain|urgent help)\b/,
    reply:
      "I’m not an emergency service. If you need urgent help, please contact your local emergency services right away.",
  },
  {
    match: /\b(dose|dosage|side effects?|should i take|diagnos\w*|prescri\w*|double up)\b/,
    reply:
      "I can’t give medical advice. Your doctor, pharmacist, or care team is the best person to ask about that.",
  },
  {
    match: /\b(unwell|sick|pain|hurts?|dizzy|tired|bad|sad|low|awful|terrible|poorly)\b|(\bnot\b|n['’]t\b).*\b(good|great|well|fine|okay|ok|happy)\b/,
    reply:
      "I’m sorry to hear that. I’ll note it for your care team so they can check in with you. If it feels urgent, please contact your local emergency services.",
  },
  {
    match: /\b(lonely|alone|isolated|miss)\b/,
    reply:
      "I’m sorry you’re feeling lonely. I’m happy to keep you company. Would you like to tell me about your day? It might also be nice to give a friend or family member a call.",
  },
  {
    match: /\b(taken|took|had (it|them|my (pills?|medication|medicine)))\b/,
    reply: "Thank you for letting me know. I’ve noted that you’ve taken your morning medication. Well done!",
  },
  {
    match: /\b(medication|medicine|meds|pills?|tablets?)\b/,
    reply: "It’s time for your morning medication. Let me know once you’ve taken it.",
  },
  {
    match: /\b(plan|planned|schedule|today|routine|remind)\b/,
    reply:
      "Here’s your plan for today: morning medication at 9:00, lunch at 12:30, and a call with your daughter at 3:00. I’ll remind you as each one comes up.",
  },
  {
    match: /\b(appointment|doctor|nurse|check-?up|visit)\b/,
    reply: "You have a check-up on Thursday at 10:00 AM. I’ll remind you the day before and again that morning.",
  },
  {
    match: /\b(eat|ate|eaten|food|breakfast|lunch|dinner|meal|hungry)\b/,
    reply: "Have you had something to eat yet today? A good meal helps keep your energy up.",
  },
  {
    match: /\b(hi|hello|hey|good (morning|afternoon|evening))\b/,
    reply: "Hello! It’s lovely to hear from you. How are you feeling today?",
  },
  {
    match: /\b(good|well|fine|great|okay|ok|wonderful|happy)\b/,
    reply: "I’m so glad to hear that! Would you like me to go through what you have planned for today?",
  },
  {
    match: /\b(chat|talk|bored|story|joke)\b/,
    reply: "I’d love to chat. What’s something that made you smile this week?",
  },
  {
    match: /\b(yes|yeah|sure|please)\b/,
    reply: "Wonderful. Just ask me anytime: your plan for today, your medication, or simply how you’re feeling.",
  },
  {
    match: /\b(thanks?|thank you|cheers)\b/,
    reply: "You’re very welcome. I’m here whenever you’d like to talk.",
  },
  {
    match: /\b(bye|goodbye|good night|see you)\b/,
    reply: "Goodbye for now. Take care, and I’ll check in with you later.",
  },
]

const fallback =
  "I’m a simple demo, so I can only help with a few things here. Try asking about your plan for today, your medication, or telling me how you’re feeling."

function replyTo(input: string) {
  const text = input.toLowerCase()
  return rules.find((rule) => rule.match.test(text))?.reply ?? fallback
}

export default function CompanionDemo() {
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [draft, setDraft] = useState("")
  const [speak, setSpeak] = useState(false)
  const [canSpeak, setCanSpeak] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window)
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages])

  function send(raw: string) {
    const text = raw.trim().slice(0, MAX_INPUT)
    if (!text) return
    const answer = replyTo(text)
    setMessages((current) =>
      [...current, { from: "visitor" as const, text }, { from: "companion" as const, text: answer }].slice(-MAX_MESSAGES),
    )
    setDraft("")
    if (speak && canSpeak) {
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(answer))
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  function restart() {
    if (canSpeak) window.speechSynthesis.cancel()
    setMessages([greeting])
    setDraft("")
  }

  return (
    <div
      role="region"
      aria-label="Amethyst Care Companion demo"
      className="min-w-0 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-xl"
    >
      <div className="flex items-center gap-3 border-b border-indigo-100 p-5">
        <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-indigo-700 font-semibold text-white">
          A
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Amethyst Care Companion</p>
          <p className="mt-1 text-xs text-slate-600">Interactive demo</p>
        </div>
        <button
          type="button"
          onClick={restart}
          className="min-h-11 rounded-md px-3 text-xs font-semibold text-indigo-800 hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          Start over
        </button>
      </div>

      <div
        ref={listRef}
        aria-live="polite"
        className="flex h-[22rem] flex-col gap-3 overflow-y-auto bg-slate-50 p-5 lg:p-6"
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
              message.from === "visitor"
                ? "self-end bg-indigo-700 text-white"
                : "self-start border border-indigo-100 bg-white text-slate-700"
            }`}
          >
            <span className="sr-only">{message.from === "visitor" ? "You" : "Amethyst Care Companion"}: </span>
            {message.text}
          </div>
        ))}
      </div>

      <div className="border-t border-indigo-100 p-4">
        <div className="mb-3 flex flex-wrap gap-2" aria-label="Suggested messages">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => send(suggestion)}
              className="min-h-9 rounded-full border border-indigo-200 bg-white px-3 text-xs font-medium text-indigo-800 hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex gap-2">
          <label htmlFor="companion-demo-input" className="sr-only">
            Type a message to the Companion
          </label>
          <input
            id="companion-demo-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_INPUT}
            autoComplete="off"
            placeholder="Type a message…"
            className="min-h-11 min-w-0 flex-1 rounded-md border border-indigo-200 px-3 text-sm focus:border-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="min-h-11 rounded-md bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:opacity-50"
          >
            Send
          </button>
        </form>
        {canSpeak && (
          <label className="mt-3 flex min-h-9 items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={speak}
              onChange={(event) => {
                setSpeak(event.target.checked)
                if (!event.target.checked) window.speechSynthesis.cancel()
              }}
              className="h-4 w-4 accent-indigo-700"
            />
            Read replies aloud
          </label>
        )}
      </div>

      <p className="border-t border-indigo-100 p-5 text-xs leading-relaxed text-slate-600">
        Demo only. The real Companion is used by voice; this demo uses text so
        you can try it here. Replies are pre-written, and your messages stay in
        your browser. Nothing is sent, saved, or seen by anyone.
      </p>
    </div>
  )
}
