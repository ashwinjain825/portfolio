export interface ExperienceEntry {
  id: string;
  advancementTitle: string;
  role: string;
  organization: string;
  duration: string;
  meta?: string;
  impactMetric: string;
  responsibilities: string[];
  type: "leadership" | "technical" | "community";
}

export interface AchievementEntry {
  id: string;
  badge: string;
  title: string;
  period: string;
  detail: string;
}

export const experiences: ExperienceEntry[] = [
  {
    id: "google-student-ambassador",
    advancementTitle: "ADVANCEMENT UNLOCKED · COMMUNITY CATALYST",
    role: "Google Student Ambassador",
    organization: "Google Student Ambassador Program",
    duration: "May 2026 – Present",
    meta: "GID: 4975",
    impactMetric: "5+ Events · 500+ Attendees Reached",
    type: "leadership",
    responsibilities: [
      "Spearheaded promotion of Google developer technologies and learning resources across student communities.",
      "Orchestrated 5+ technical workshops, sessions, and developer outreach events reaching over 500 attendees.",
      "Encouraged peer adoption of modern cloud, AI, and web engineering workflows.",
    ],
  },
  {
    id: "gdg-iiitdm-kurnool",
    advancementTitle: "ADVANCEMENT UNLOCKED · DEVOPS ARCHITECT",
    role: "Sub-Coordinator — DevOps",
    organization: "GDG on Campus, IIITDM Kurnool",
    duration: "Jul 2026 – Present",
    impactMetric: "150+ Student Workshop Participants",
    type: "technical",
    responsibilities: [
      "Conducted an end-to-end Introduction to Web Development session for 150+ student participants covering HTML, CSS, JavaScript, frontend vs backend, deployment, and a live mini-project.",
      "Coordinate technical workshops, developer community initiatives, and core club operations.",
      "Collaborated on campus digital infrastructure initiatives including open-source tooling.",
    ],
  },
  {
    id: "dataworks-club",
    advancementTitle: "ADVANCEMENT UNLOCKED · PYTHON MENTOR",
    role: "Sub-Coordinator",
    organization: "DataWorks Club, IIITDM Kurnool",
    duration: "Jul 2026 – Present",
    impactMetric: "Python Foundations & Technical Mentorship",
    type: "technical",
    responsibilities: [
      "Introduced incoming students to Python programming, core syntax, and fundamental problem-solving principles.",
      "Contributed actively to club technical initiatives, coding sessions, and event execution.",
    ],
  },
  {
    id: "campus-committees",
    advancementTitle: "SIDE QUEST · CAMPUS OPERATIONS",
    role: "Competitive Coding & Event Contributor",
    organization: "BitSquad & Freshers Party Committee 2026",
    duration: "2025 – 2026",
    impactMetric: "Accounts, Sponsorships & CP Community",
    type: "community",
    responsibilities: [
      "Participated in competitive programming community activities and problem-solving sessions with BitSquad.",
      "Handled accounts and sponsorship coordination as part of the Freshers Party Committee 2026.",
    ],
  },
];

export const achievements: AchievementEntry[] = [
  {
    id: "nda-155",
    badge: "DEFENCE QUALIFIER",
    title: "NDA-155 Written Examination Qualifier",
    period: "SSB Appointment",
    detail:
      "Cleared the UPSC National Defence Academy (NDA-155) written examination and earned an SSB interview appointment.",
  },
  {
    id: "swimming-district",
    badge: "ATHLETICS · BRONZE ×2",
    title: "District-Level Swimming Bronze Medalist",
    period: "2018 & 2019",
    detail:
      "Earned consecutive district-level bronze medals in competitive swimming events in Alwar.",
  },
  {
    id: "cbse-cluster-swimming",
    badge: "CLUSTER ATHLETE",
    title: "CBSE Cluster Swimming Participant",
    period: "2019",
    detail:
      "Competed at the CBSE Cluster Swimming Championship in the 200m individual event and team relay.",
  },
];
