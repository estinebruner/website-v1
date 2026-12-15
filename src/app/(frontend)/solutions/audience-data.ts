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
  /** What the care portal shows this audience between visits */
  portal: string
  heroImage: string
  heroImageAlt: string
  heroSignal: string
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
    title: "Support recovery at home, fewer avoidable readmissions.",
    people: "patients",
    portal:
      "After discharge, the care portal shows your team how each patient is keeping up with their recovery routine at home, so you can focus follow-up on the patients who may need it most.",
    description:
      "Support patients from discharge through recovery at home. Amethyst Care helps hospitals reinforce care instructions, maintain everyday connection, and focus follow-up—with fewer avoidable readmissions and lower cost of care as key evaluation goals.",
    heroImage: "/amethyst-assets/customer-pages/hospitals-care.jpg",
    heroImageAlt: "Nurse walking with an older patient in a bright hospital corridor",
    heroSignal: "Supported care transitions",
    challenge:
      "When hospital care ends, patients still need support with medication, meals, appointments, and daily routines. Stretched teams cannot check in with every patient as often as they would like.",
    emphasis:
      "Discharge transitions can leave patients without the structure they relied on in the hospital. This is a critical opportunity to reinforce recovery instructions and maintain connection before small gaps become bigger problems.",
    hospitalAtHome: true,
    benefits: [
      { title: "Reduce avoidable readmissions", description: "Support medication routines and follow-up appointments after discharge. Evaluate whether more consistent follow-through contributes to fewer 30-day readmissions and emergency visits." },
      { title: "Control the cost of care", description: "Help teams prioritize follow-up and reduce repetitive coordination. Assess staff time, unplanned care costs, and the full cost of delivery rather than assuming every avoided hospital visit is a saving." },
      { title: "Address loneliness and isolation", description: "Offer regular conversation and encouragement between clinical contacts. Include patient-reported connection, well-being, and experience in the evaluation alongside clinical results." },
    ],
    roi: [
      { title: "Clinical and financial value", description: "Compare readmissions and emergency visits before and during the pilot for a comparable patient group. Use your own cost data and payment arrangements to estimate the value of changes." },
      { title: "Time returned to care teams", description: "Measure time spent on routine check-ins and coordination, including time needed to review activity and follow up. Value only the capacity that your team can realistically use." },
      { title: "A complete investment picture", description: "Compare potential benefits with subscription, implementation, integration, and ongoing staff costs. Separate cash savings from additional capacity and patient-experience improvements." },
    ],
    reimbursement:
      "There may be a reimbursement pathway through eligible care-management or remote-care services. The right approach depends on the service delivered, payer, geography, and documentation—not the device alone. We can discuss potential fit with your reimbursement team without assuming coverage or payment.",
    workflow: [
      { number: "01", title: "Agree the patient group and goals", description: "Choose a hospital service or discharge program, record starting measures, and agree what improvement would justify investment." },
      { number: "02", title: "Support the transition home", description: "Introduce the Amethyst Care Companion before discharge, align reminders with care instructions, and agree who reviews engagement and follows up." },
      { number: "03", title: "Review outcomes and costs", description: "Combine engagement activity with your hospital’s readmission, follow-up, patient feedback, and staff-time data before deciding to expand." },
    ],
    outcomeTitle: "A hospital scorecard that goes beyond device use.",
    outcomes: [
      "30-day readmissions, emergency visits, and unplanned returns",
      "Cost of delivery and staff coordination time",
      "Medication routines and follow-up appointment completion",
      "Patient-reported loneliness, connection, and experience",
    ],
  },
  "senior-living": {
    evidenceSetting: "senior-living",
    eyebrow: "For independent & assisted living",
    title: "Help residents stay independent and connected.",
    people: "residents",
    portal:
      "The care portal gives your team a view of each resident’s routines and engagement across your communities, so changes are easier to spot between staff contacts.",
    description:
      "Give residents consistent everyday support while helping your communities make the most of staff capacity. Evaluate quality of life, daily independence, resident experience, and the cost of delivering that support across locations.",
    heroImage: "/amethyst-assets/customer-pages/senior-living-care.jpg",
    heroImageAlt: "Care professional joining older residents in a creative activity",
    heroSignal: "Connection in daily life",
    challenge:
      "Residents are arriving later in life with more complex needs, and care needs can increase faster than staffing capacity. Routine reminders and repeated check-ins take time, while meaningful connection and consistent service remain central to the experience your community promises.",
    emphasis:
      "Independence and connection are part of the business case—not extras. Better daily support should improve the experience of living in your community while making the delivery model sustainable.",
    benefits: [
      { title: "Protect quality of life", description: "Provide conversation, activity prompts, and encouragement to support connection. Track resident feedback on loneliness, confidence, and everyday experience rather than relying on interaction counts alone." },
      { title: "Use staff time where it matters", description: "Reinforce medication, meal, and appointment routines between staff contacts. Evaluate whether routine work becomes more manageable without reducing essential human care." },
      { title: "Deliver consistently across sites", description: "Give leaders a clearer view of engagement and scheduled support across communities. Identify differences in adoption and delivery so successful approaches can be shared." },
    ],
    roi: [
      { title: "Understand cost per resident", description: "Compare the total monthly cost of the service with the staff time needed to provide routine support today. Include training, review, and follow-up effort in the comparison." },
      { title: "Evaluate service value", description: "Use resident experience, independence, participation, and family feedback to assess service quality. Retention may be a longer-term measure, but should not be attributed to the Amethyst Care Companion without evidence." },
      { title: "Build a repeatable operating model", description: "Compare implementation effort and ongoing workload across locations. Expand only where adoption, experience, and cost support a sustainable model." },
    ],
    reimbursement:
      "There may be a reimbursement pathway where eligible clinical services are delivered by an appropriately qualified care provider. Eligibility varies by payer, location, and service model; companionship alone should not be assumed reimbursable. We can help explore the right conversations with your clinical partners.",
    workflow: [
      { number: "01", title: "Choose a starting community", description: "Identify a group of residents and agree goals for independence, connection, routine support, and staff workload." },
      { number: "02", title: "Fit support to daily life", description: "Personalize schedules and preferences, train the team, and agree when engagement changes need human follow-up." },
      { number: "03", title: "Review value before expanding", description: "Assess resident feedback, staff time, routine follow-through, and cost per resident before extending to more locations." },
    ],
    outcomeTitle: "Measure the experience and the operating model.",
    outcomes: [
      "Resident-reported connection, loneliness, and confidence",
      "Participation in daily routines and community activities",
      "Staff time and monthly cost per resident",
      "Consistency of service across communities",
    ],
  },
  homecare: {
    evidenceSetting: "homecare",
    eyebrow: "For homecare organizations",
    title: "Make every visit more informed and every care hour count.",
    people: "clients",
    portal:
      "Between home visits, the care portal shows coordinators how each client is doing, so they can prioritize calls and plan follow-up before the next visit.",
    description:
      "Extend support between home visits without relying only on additional calls. Help clients follow daily routines, stay connected, and give coordinators useful context for planning human follow-up.",
    heroImage: "/amethyst-assets/customer-pages/homecare-care.jpg",
    heroImageAlt: "Homecare professional reviewing a daily plan with an older client",
    heroSignal: "Care between visits",
    challenge:
      "Homecare teams have limited visibility between visits. Missed medications, changes in routine, or growing loneliness can be difficult to see, while repeated check-in calls and coordination consume time across a dispersed client group.",
    emphasis:
      "The value of a visit depends on what happens before and after it. Consistent support between visits can help your organization deliver a more connected service without replacing personal care.",
    benefits: [
      { title: "Strengthen care-plan follow-through", description: "Reinforce agreed medication, meal, and appointment routines at home. Evaluate whether clients find it easier to follow their plan between scheduled visits." },
      { title: "Improve coordination efficiency", description: "Use engagement patterns to help prioritize calls and follow-up. Measure time spent reviewing activity as well as any reduction in repetitive coordination." },
      { title: "Reduce isolation between visits", description: "Offer accessible conversation and encouragement when a care professional is not present. Gather client feedback on connection, confidence, and ease of use." },
    ],
    roi: [
      { title: "Value coordination capacity", description: "Compare call and administration time per client before and during the pilot. Include all review and follow-up time to understand the net effect on workload." },
      { title: "Assess service quality", description: "Track care-plan follow-through, client feedback, and missed engagement. Where appropriate, work with clinical partners to review unplanned care use without assuming a causal reduction." },
      { title: "Grow sustainably", description: "Estimate the cost of supporting additional clients, including device setup, training, and ongoing service. Test whether the model can grow without matching growth in routine coordination work." },
    ],
    reimbursement:
      "There may be a reimbursement pathway when your organization or clinical partner provides eligible care-management or remote-care services. This depends on local rules, payer requirements, and the care actually delivered. We can discuss potential options with your team; payment is not guaranteed.",
    workflow: [
      { number: "01", title: "Choose a group of clients", description: "Agree care goals, record current coordination time, and identify the routines clients need help maintaining." },
      { number: "02", title: "Connect support to existing care", description: "Align reminders with care plans and agree who reviews activity, makes follow-up calls, and updates the team." },
      { number: "03", title: "Review quality and cost", description: "Compare client experience, care-plan follow-through, coordination effort, and total service cost before expanding." },
    ],
    outcomeTitle: "Know what improves between visits.",
    outcomes: [
      "Care-plan follow-through and client confidence",
      "Coordinator time per client and cost of service",
      "Client-reported connection and loneliness",
      "Follow-up responsiveness and service experience",
    ],
  },
} satisfies Record<string, Audience>
