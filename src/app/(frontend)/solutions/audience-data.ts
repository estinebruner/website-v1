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
    title: "Extend support beyond the bedside.",
    description:
      "Give older patients a simple voice-based companion for routine prompts, orientation, and connection—while helping clinical teams see engagement patterns between in-person touchpoints.",
    challenge:
      "Busy wards and constrained teams make it difficult to provide frequent, consistent non-clinical check-ins. Discharge transitions can also leave patients without the structure they relied on in hospital.",
    benefits: [
      {
        title: "Consistent patient engagement",
        description:
          "Voice-led check-ins and prompts support orientation, routines, and social connection throughout the day.",
      },
      {
        title: "Visibility between rounds",
        description:
          "Engagement and schedule trends give teams another source of context for prioritising human attention.",
      },
      {
        title: "A smoother transition home",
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
          "Use portal analytics and team feedback to evaluate engagement and operational fit.",
      },
    ],
    outcomeTitle:
      "Support the moments that fall between clinical interventions.",
    outcomes: [
      "More opportunities for meaningful daily engagement",
      "Consistent routine prompts without adding another screen",
      "A scalable support layer across beds, wards, and pathways",
    ],
  },
  "senior-living": {
    eyebrow: "For independent & assisted living",
    title: "Make every day feel more connected and supported.",
    description:
      "The Amethyst Care Companion provides residents with accessible conversation, reminders, and everyday structure while giving care teams a clearer view of engagement across the community.",
    challenge:
      "Residents are arriving with more complex needs while staffing pressure and administrative work reduce the time available for sustained one-to-one engagement.",
    benefits: [
      {
        title: "Companionship at any hour",
        description:
          "Natural voice interaction creates more opportunities for conversation, encouragement, and connection.",
      },
      {
        title: "Everyday routine support",
        description:
          "Medication, meal, activity, and appointment prompts help residents maintain structure and independence.",
      },
      {
        title: "Community-wide insight",
        description:
          "The care portal helps teams review engagement, schedules, and resident-level trends across rooms and sites.",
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
    outcomeTitle: "Help human care reach further across your community.",
    outcomes: [
      "24/7 opportunities for resident engagement",
      "More consistent support for meals, medication, and activities",
      "A predictable model that can scale across locations",
    ],
  },
  homecare: {
    eyebrow: "For homecare organizations",
    title: "Stay present between home visits.",
    description:
      "Support clients with conversation, routine prompts, and proactive check-ins between scheduled visits, while giving care coordinators a clearer picture of day-to-day engagement.",
    challenge:
      "Homecare teams have limited visibility between visits. Small changes in routine, motivation, or social engagement can be difficult to see until they begin to affect wellbeing.",
    benefits: [
      {
        title: "Continuity between visits",
        description:
          "A familiar voice companion reinforces agreed routines and provides support when a carer is not in the home.",
      },
      {
        title: "Accessible by design",
        description:
          "Voice interaction avoids the complexity of touchscreens, apps, and small controls for older clients.",
      },
      {
        title: "Actionable coordination",
        description:
          "Portal trends can help coordinators focus follow-up where human attention may have the greatest value.",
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
        title: "Coordinate from one portal",
        description:
          "Review engagement across clients and use insight to guide follow-up.",
      },
    ],
    outcomeTitle: "Add a dependable layer of support around every visit.",
    outcomes: [
      "Reinforcement of care-plan routines at home",
      "More social interaction for people living alone",
      "Scalable visibility across a distributed client base",
    ],
  },
  "hospital-at-home": {
    eyebrow: "For hospital at home",
    title: "Bring structure and reassurance into recovery at home.",
    description:
      "Complement remote clinical care with voice-based routine support, check-ins, and engagement that help older patients feel connected throughout an at-home care episode.",
    challenge:
      "Hospital-at-home pathways need more than remote observations. Patients also need clear routines, regular reassurance, and accessible support between clinical contacts.",
    benefits: [
      {
        title: "Recovery routine support",
        description:
          "Timed prompts help reinforce medication, meals, hydration, appointments, and agreed daily activities.",
      },
      {
        title: "A low-friction interface",
        description:
          "Patients can engage naturally by voice without learning another app or managing a screen.",
      },
      {
        title: "Connected pathway insight",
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
    outcomeTitle: "Support confidence and consistency throughout at-home care.",
    outcomes: [
      "Clear routine prompts between virtual and in-person contacts",
      "A familiar source of companionship during recovery",
      "A repeatable engagement layer for distributed care delivery",
    ],
  },
} satisfies Record<string, Audience>
