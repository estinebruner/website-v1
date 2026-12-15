import type { EvidenceSetting } from "../deck-evidence"

interface ValuePoint {
  title: string
  description: string
}

export interface Audience {
  eyebrow: string
  title: string
  description: string
  /** Who this organization cares for, e.g. "patients" or "residents" */
  people: string
  heroImage: string
  heroImageAlt: string
  heroSignal: string
  challengeTitle: string
  challenge: string
  emphasis: string
  benefits: ValuePoint[]
  roi: ValuePoint[]
  reimbursement: string
  evidenceSetting: EvidenceSetting
  hospitalAtHome?: boolean
  workflow: Array<{ number: string; title: string; description: string }>
  outcomeTitle: string
  outcomes: string[]
}

export const audiences = {
  hospitals: {
    evidenceSetting: "hospitals",
    eyebrow: "For hospitals & health systems",
    title: "Keep patients home after they leave the hospital.",
    description:
      "Every readmission is costly, for patients and for hospitals facing Medicare penalties. Amethyst Care helps patients stay on track with their recovery plan once they’re home.",
    people: "patients",
    heroImage: "/amethyst-assets/customer-pages/hospitals-care.jpg",
    heroImageAlt: "Nurse walking with an older patient in a bright hospital corridor",
    heroSignal: "Support after discharge",
    challengeTitle: "The first weeks at home are when patients need the most support.",
    challenge:
      "Once patients go home, they have to manage new medications, meals, appointments, and daily routines on their own. Many miss doses or feel isolated, and your team can’t call every patient every day.",
    emphasis:
      "Missed medications and loneliness are both linked to readmissions. Daily support at home helps patients stay on track and shows your team who needs a call.",
    hospitalAtHome: true,
    benefits: [
      { title: "Fewer avoidable readmissions", description: "Daily reminders help patients take their medications on time and keep follow-up appointments. We’ll track 30-day readmissions and ER visits with you." },
      { title: "Lower cost of care", description: "Spend less staff time on routine check-in calls and focus your team on the patients who need it. We’ll count real costs, not just avoided bed days." },
      { title: "Less loneliness at home", description: "Patients have a friendly voice to talk to every day, between clinical visits. We’ll ask patients how connected they feel, alongside clinical results." },
    ],
    roi: [
      { title: "Readmissions and ER visits", description: "Compare readmissions and ER visits before and during the pilot for a similar group of patients, using your own cost and payment data." },
      { title: "Staff time", description: "Measure the time your team spends on routine check-ins and follow-up, including time spent reviewing the dashboard." },
      { title: "The full cost", description: "Weigh the benefits against the subscription, setup, and staff time. We’ll keep real savings separate from time saved." },
    ],
    reimbursement:
      "Some remote care and care-management services may be billable to Medicare and other payers. It depends on the service you deliver, the payer, and your documentation, not the device alone. We’re happy to talk it through with your billing team.",
    workflow: [
      { number: "01", title: "Choose your patients and goals", description: "Pick a service or discharge program, note your current numbers, and agree what result would make it worth it." },
      { number: "02", title: "Set patients up before they go home", description: "Introduce the Companion before discharge, match reminders to their care instructions, and decide who on your team follows up." },
      { number: "03", title: "Review the results", description: "Look at readmissions, follow-up, patient feedback, and staff time before deciding to expand." },
    ],
    outcomeTitle: "Results that matter to your hospital.",
    outcomes: [
      "30-day readmissions and ER visits",
      "Medications taken and follow-up appointments kept",
      "Staff time and cost of care",
      "How connected and supported patients feel",
    ],
  },
  "senior-living": {
    evidenceSetting: "senior-living",
    eyebrow: "For independent & assisted living",
    title: "Help residents stay independent longer.",
    description:
      "Residents are moving in later in life with more complex needs, while staffing gets harder and costs keep rising. Amethyst Care helps residents keep up with daily routines and stay connected, so your team can focus on the care only people can give.",
    people: "residents",
    heroImage: "/amethyst-assets/customer-pages/senior-living-care.jpg",
    heroImageAlt: "Care professional joining older residents in a creative activity",
    heroSignal: "Connection every day",
    challengeTitle: "Residents need more support. Your team is already stretched.",
    challenge:
      "Residents who feel lonely or disconnected are more likely to have health problems. Calls from residents and families to the front desk add to your team’s workload. And every hospital stay is hard on residents and on your community.",
    emphasis:
      "Keeping residents out of the hospital is one of the biggest wins for any community: for residents, for their families, and for your bottom line.",
    benefits: [
      { title: "Residents feel less alone", description: "A friendly voice to talk to, plus activity prompts and encouragement. We’ll ask residents how connected and confident they feel." },
      { title: "Medications and meals on track", description: "Reminders for medications, meals, and appointments between staff visits, without adding to your team’s workload." },
      { title: "The same care at every community", description: "See activity across all your communities in one place, and share what’s working." },
    ],
    roi: [
      { title: "Cost per resident", description: "Compare the monthly cost of the service with the staff time routine reminders take today, including training and follow-up." },
      { title: "Resident experience", description: "Use resident and family feedback on independence and quality of life to see what’s improving." },
      { title: "Room to grow", description: "Compare setup effort and workload across communities, then expand where it’s working." },
    ],
    reimbursement:
      "In some cases, clinical services delivered by a qualified care provider may be reimbursable. It depends on the payer, your location, and the service. Companionship on its own usually isn’t covered. We can help you start those conversations with your clinical partners.",
    workflow: [
      { number: "01", title: "Choose a starting community", description: "Pick a group of residents and agree your goals for independence, connection, daily routines, and staff time." },
      { number: "02", title: "Fit it to daily life", description: "Set schedules around each resident’s preferences, train your team, and agree when a change needs a personal check-in." },
      { number: "03", title: "Review before expanding", description: "Look at resident feedback, staff time, and cost per resident before adding more communities." },
    ],
    outcomeTitle: "Results for residents and your team.",
    outcomes: [
      "How connected and confident residents feel",
      "Medications, meals, and activities kept up",
      "Staff time and monthly cost per resident",
      "Consistent service across communities",
    ],
  },
  homecare: {
    evidenceSetting: "homecare",
    eyebrow: "For homecare organizations",
    title: "Support for clients between visits.",
    description:
      "Your team can’t be there every hour of the day. Amethyst Care helps clients keep up with medications and daily routines when you’re not there, and shows coordinators who needs a call first.",
    people: "clients",
    heroImage: "/amethyst-assets/customer-pages/homecare-care.jpg",
    heroImageAlt: "Homecare professional reviewing a daily plan with an older client",
    heroSignal: "Care between visits",
    challengeTitle: "You can’t see what happens between visits.",
    challenge:
      "Clients spend long hours on their own between visits. Missed medications, skipped meals, and loneliness are hard to spot, and check-in calls take up hours of coordinator time.",
    emphasis:
      "Every visit works better when clients stay on track in between. Daily support helps, without replacing the personal care your team provides.",
    benefits: [
      { title: "Clients stick to their care plan", description: "Reminders for medications, meals, and appointments help clients follow their plan between visits." },
      { title: "Fewer routine calls", description: "See who’s on track and who isn’t, so coordinators call the clients who need it most." },
      { title: "Less loneliness between visits", description: "Clients have someone to talk to when your team isn’t there. We’ll ask how connected and confident they feel." },
    ],
    roi: [
      { title: "Coordinator time", description: "Compare call and admin time per client before and during the pilot, including time spent reviewing the dashboard." },
      { title: "Quality of care", description: "Track care-plan follow-through, client feedback, and missed check-ins. Where it makes sense, we’ll look at hospital visits with your clinical partners." },
      { title: "Room to grow", description: "Work out the cost of adding more clients, including devices, setup, and support, and whether you can grow without adding as many calls." },
    ],
    reimbursement:
      "If your organization or a clinical partner provides eligible care-management or remote care services, some costs may be reimbursable. It depends on local rules, the payer, and the care you deliver. We’re happy to talk it through, but we can’t promise payment.",
    workflow: [
      { number: "01", title: "Choose a group of clients", description: "Agree your goals, note how much time check-in calls take today, and pick the routines clients need help with." },
      { number: "02", title: "Connect it to your care plans", description: "Match reminders to each client’s care plan and agree who reviews activity and makes follow-up calls." },
      { number: "03", title: "Review quality and cost", description: "Compare client experience, care-plan follow-through, coordinator time, and total cost before expanding." },
    ],
    outcomeTitle: "Know what’s working between visits.",
    outcomes: [
      "Care-plan follow-through and client confidence",
      "Coordinator time and cost per client",
      "How connected clients feel",
      "How quickly your team follows up",
    ],
  },
} satisfies Record<string, Audience>
