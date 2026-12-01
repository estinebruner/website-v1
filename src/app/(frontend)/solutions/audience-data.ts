export interface Audience {
  eyebrow: string
  title: string
  description: string
  challenge: string
  benefits: Array<{ title: string; description: string }>
  workflow: Array<{ number: string; title: string; description: string }>
  outcomeTitle: string
  outcomes: string[]
}

export const audiences = {
  hospitals: {
    eyebrow: "For hospitals",
    title: "Make fewer avoidable readmissions your next care objective.",
    description:
      "Strengthen discharge follow-through, support care-plan adherence, and give clinical leaders visibility between contacts. Build a value-based care evaluation around unplanned utilization and care continuity.",
    challenge:
      "Busy wards and constrained teams make it difficult to provide frequent, consistent non-clinical check-ins. Discharge transitions can also leave patients without the structure they relied on in hospital.",
    benefits: [
      {
        title: "Address preventable returns",
        description:
          "Reinforce medication and recovery routines after discharge, with fewer avoidable readmissions as a measurable pilot objective—not a guaranteed result.",
      },
      {
        title: "Focus clinical capacity",
        description:
          "Use gaps in scheduled engagement to inform follow-up priorities and evaluate coordination time alongside existing workflows.",
      },
      {
        title: "Strengthen care continuity",
        description:
          "Maintain familiar routines and reminders as patients move from inpatient care into supported recovery.",
      },
    ],
    workflow: [
      {
        number: "01",
        title: "Select a focused cohort",
        description:
          "Choose a ward, pathway, or patient group with clear engagement needs.",
      },
      {
        number: "02",
        title: "Configure care routines",
        description:
          "Set up relevant reminders, prompts, and check-in schedules with your team.",
      },
      {
        number: "03",
        title: "Review pilot insight",
        description:
          "Use platform analytics and team feedback to evaluate engagement and operational fit.",
      },
    ],
    outcomeTitle:
      "Evaluate impact against the measures your health system owns.",
    outcomes: [
      "30-day readmissions and unplanned care utilization",
      "Post-discharge follow-up and care-plan follow-through",
      "Staff coordination time and operational fit",
    ],
  },
  "senior-living": {
    eyebrow: "For independent & assisted living",
    title: "Scale quality of care. Protect team capacity.",
    description:
      "Support resident independence and consistent service delivery across your communities. Give leadership the engagement visibility needed to evaluate resident experience, team workload, and a scalable operating model.",
    challenge:
      "Residents are arriving with more complex needs while staffing pressure and administrative work reduce the time available for sustained one-to-one engagement.",
    benefits: [
      {
        title: "Strengthen resident experience",
        description:
          "Natural voice interaction creates more opportunities for conversation, encouragement, and connection.",
      },
      {
        title: "Support independence",
        description:
          "Medication, meal, activity, and appointment prompts help residents maintain structure and independence.",
      },
      {
        title: "Improve operational consistency",
        description:
          "The care platform helps teams review engagement, schedules, and resident-level trends across rooms and sites.",
      },
    ],
    workflow: [
      {
        number: "01",
        title: "Choose a resident group",
        description:
          "Start with residents who would benefit from additional routine or social support.",
      },
      {
        number: "02",
        title: "Personalise each companion",
        description:
          "Configure profiles, schedules, and engagement preferences during onboarding.",
      },
      {
        number: "03",
        title: "Measure and expand",
        description:
          "Review the pilot with your care team and build the case for wider deployment.",
      },
    ],
    outcomeTitle: "Build the case for quality and sustainable growth.",
    outcomes: [
      "Resident engagement and experience feedback",
      "Routine follow-through and staff workload",
      "Consistency of delivery across communities",
    ],
  },
  homecare: {
    eyebrow: "For homecare organizations",
    title: "Make every visit more informed. Every care hour count.",
    description:
      "Give your homecare organization visibility between visits, strengthen care-plan follow-through, and help coordinators direct human attention where it can add the most value.",
    challenge:
      "Homecare teams have limited visibility between visits. Small changes in routine, motivation, or social engagement can be difficult to see until they begin to affect wellbeing.",
    benefits: [
      {
        title: "Close gaps in care delivery",
        description:
          "A familiar voice companion reinforces agreed routines and provides support when a carer is not in the home.",
      },
      {
        title: "Support consistent adoption",
        description:
          "Voice interaction avoids the complexity of touchscreens, apps, and small controls for older clients.",
      },
      {
        title: "Use coordination time effectively",
        description:
          "Engagement trends can help coordinators focus follow-up where human attention may have the greatest value.",
      },
    ],
    workflow: [
      {
        number: "01",
        title: "Identify suitable clients",
        description:
          "Define the needs, routines, and support goals for a focused pilot group.",
      },
      {
        number: "02",
        title: "Deploy with care plans",
        description:
          "Align reminders and engagement schedules with existing homecare workflows.",
      },
      {
        number: "03",
        title: "Coordinate from one platform",
        description:
          "Review engagement across clients and use insight to guide follow-up.",
      },
    ],
    outcomeTitle: "Measure value across a distributed client population.",
    outcomes: [
      "Care-plan follow-through between visits",
      "Coordinator time spent on routine follow-up",
      "Client engagement and service experience",
    ],
  },
  "hospital-at-home": {
    eyebrow: "For hospital at home",
    title: "Extend acute care pathways without extending overhead.",
    description:
      "Support care delivery outside the hospital with consistent recovery routines and engagement visibility. Evaluate pathway completion, unplanned transfers, and the operational effort required to scale.",
    challenge:
      "Hospital-at-home pathways need more than remote observations. Patients also need clear routines, regular reassurance, and accessible support between clinical contacts.",
    benefits: [
      {
        title: "Strengthen pathway completion",
        description:
          "Timed prompts help reinforce medication, meals, hydration, appointments, and agreed daily activities.",
      },
      {
        title: "Reduce participation barriers",
        description:
          "Patients can engage naturally by voice without learning another app or managing a screen.",
      },
      {
        title: "Support scalable operations",
        description:
          "Engagement trends can add context to the operational view used by distributed care teams.",
      },
    ],
    workflow: [
      {
        number: "01",
        title: "Align to the pathway",
        description:
          "Select the patient cohort and define how the companion supports the model of care.",
      },
      {
        number: "02",
        title: "Deploy before transition",
        description:
          "Introduce the device and configure routines before or at the point of discharge.",
      },
      {
        number: "03",
        title: "Evaluate the episode",
        description:
          "Review engagement data, staff experience, and patient feedback at the end of the pilot.",
      },
    ],
    outcomeTitle: "Evaluate the pathway, not just the technology.",
    outcomes: [
      "Pathway completion and care-plan follow-through",
      "Unplanned transfers and hospital utilization",
      "Clinical coordination time per care episode",
    ],
  },
} satisfies Record<string, Audience>
