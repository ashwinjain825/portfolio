export interface SemesterResult {
  semester: string;
  sg: string;
  cg: string;
}

export interface EducationEntry {
  id: string;
  levelBadge: string;
  institution: string;
  shortName: string;
  degree: string;
  specialization?: string;
  duration: string;
  location: string;
  performanceLabel: string;
  performanceValue: string;
  xpPercent: number;
  semesterResults?: SemesterResult[];
  highlights: string[];
}

export interface CourseworkItem {
  code: string;
  title: string;
  domain: string;
}

export const educationList: EducationEntry[] = [
  {
    id: "iiitdm-kurnool",
    levelBadge: "LVL 2 · UNDERGRADUATE",
    institution:
      "Indian Institute of Information Technology, Design and Manufacturing, Kurnool",
    shortName: "IIITDM Kurnool",
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Artificial Intelligence and Data Science",
    duration: "Aug 2025 – May 2029 (Expected)",
    location: "Kurnool, Andhra Pradesh",
    performanceLabel: "Current CGPA (Dec 2026)",
    performanceValue: "8.14 / 10",
    xpPercent: 81.4,
    semesterResults: [
      { semester: "Sem 1", sg: "7.50", cg: "7.50" },
      { semester: "Sem 2", sg: "8.00", cg: "7.75" },
      { semester: "Sem 3", sg: "8.81", cg: "8.14" },
    ],
    highlights: [
      "Second-year undergraduate focusing on AI, mathematical computing, and full-stack engineering.",
      "Active organizer and technical mentor across GDG on Campus and DataWorks Club.",
      "Applying classroom algorithms and linear algebra directly into PyPI libraries and geospatial systems.",
    ],
  },
  {
    id: "dps-alwar",
    levelBadge: "CLASS XII · SENIOR SECONDARY",
    institution: "Delhi Public School, Alwar",
    shortName: "DPS Alwar",
    degree: "CBSE Class XII (Senior Secondary)",
    specialization: "Physics, Chemistry & Mathematics (PCM)",
    duration: "Completed 2025",
    location: "Alwar, Rajasthan",
    performanceLabel: "Board Aggregate",
    performanceValue: "83.6%",
    xpPercent: 84,
    highlights: [
      "Built strong mathematical foundation in calculus, vectors, and analytical problem solving.",
      "Qualified the NDA-155 written examination during senior school preparation.",
    ],
  },
  {
    id: "adinath-alwar",
    levelBadge: "CLASS X · SECONDARY",
    institution: "Adinath Public School, Alwar",
    shortName: "Adinath Public School",
    degree: "CBSE Class X (Secondary)",
    duration: "Completed 2023",
    location: "Alwar, Rajasthan",
    performanceLabel: "Board Aggregate",
    performanceValue: "90.2%",
    xpPercent: 90,
    highlights: [
      "Strong academic record alongside district-level competitive swimming participation.",
    ],
  },
];

export const relevantCoursework: CourseworkItem[] = [
  {
    code: "MATH-01",
    title: "Differential & Integral Calculus",
    domain: "Mathematics",
  },
  {
    code: "MATH-02",
    title: "Linear Algebra",
    domain: "Mathematics",
  },
  {
    code: "MATH-03",
    title: "Discrete Mathematics",
    domain: "Mathematics",
  },
  {
    code: "MATH-04",
    title: "Probability & Statistics",
    domain: "Data Science",
  },
  {
    code: "CS-01",
    title: "Object-Oriented Programming",
    domain: "Systems",
  },
  {
    code: "AI-01",
    title: "Fundamentals of Artificial Intelligence",
    domain: "Artificial Intelligence",
  },
  {
    code: "AI-02",
    title: "Machine Learning",
    domain: "Artificial Intelligence",
  },
];

export const learningFocus = {
  title: "Continuous Learning & NPTEL Exploration",
  description:
    "Beyond university coursework, I actively explore NPTEL technical lectures, algorithmic problem solving, software architecture, and mathematical computing to connect theory with production code.",
  topics: [
    "NPTEL Technical Courses",
    "Advanced Data Structures & Algorithms",
    "Software Architecture",
    "Mathematical Computing",
    "Open-Source Tooling",
  ],
};
