export interface SkillGroup {
  id: string;
  title: string;
  minecraftLabel: string;
  items: string[];
}

export interface CompetitiveProfile {
  id: string;
  platform: string;
  handle: string;
  rating: string;
  rankOrBadge: string;
  detail: string;
  snapshotNote: string;
  url: string;
}

export const personalInfo = {
  name: "Ashwin Jain",
  handle: "ashwinjain825",
  headline: "AI & Data Science Undergraduate · Software Developer · Problem Solver",
  positioning:
    "An AI & Data Science undergraduate who enjoys building practical software, exploring algorithms and mathematics, and turning technical ideas into working products.",
  introParagraphs: [
    "I am pursuing my B.Tech in Artificial Intelligence and Data Science at IIITDM Kurnool (2025–2029), originally from Alwar, Rajasthan. I prefer learning by engineering real systems—from dependency-free Python packages on PyPI to ESP32 smart-home hardware and geospatial grids.",
    "Across full-stack web apps, graph search libraries, computer vision interfaces, and competitive programming, I focus on understanding the underlying mathematics and system architecture behind every tool I ship.",
  ],
  location: {
    hometown: "Alwar, Rajasthan, India",
    campus: "Kurnool, Andhra Pradesh, India",
  },
  institution: "IIITDM Kurnool",
  degree: "B.Tech in Artificial Intelligence & Data Science",
  batch: "2025–2029",
  email: "ashwinjain825@gmail.com",
  photoUrl: "/images/ashwin-jain.jpg",
  resumeUrl: "/files/Ashwin_Jain_Resume.pdf",
  hudStatus: {
    active: "Currently Building · Exploring Algorithms & Systems",
    available: true,
    biome: "OVERWORLD // IIITDM-K",
  },
  interests: [
    "Full-Stack Web Systems",
    "Python & Open-Source Packaging",
    "Graph Search & AI Algorithms",
    "Competitive Programming",
    "Geospatial Computing & GIS",
    "Embedded IoT (ESP32)",
    "Mathematical Computing",
    "NPTEL & Self-Directed CS",
  ],
} as const;

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    minecraftLabel: "CORE_SYNTAX",
    items: ["C", "C++", "Python", "JavaScript", "PHP", "SQL"],
  },
  {
    id: "web",
    title: "Web Development",
    minecraftLabel: "CRAFTING_WEB",
    items: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "REST APIs & API Handling",
      "SPA Routing",
      "OpenStreetMap",
    ],
  },
  {
    id: "cloud",
    title: "Databases & Cloud",
    minecraftLabel: "ENDER_STORAGE",
    items: [
      "MySQL",
      "MongoDB",
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "Firebase Hosting",
      "Google OAuth",
    ],
  },
  {
    id: "cs-ai",
    title: "AI, Algorithms & CS",
    minecraftLabel: "ENCHANT_LOGIC",
    items: [
      "Data Structures & Algorithms",
      "Competitive Programming",
      "Graph Search (BFS, DFS, UCS, A*)",
      "Object-Oriented Programming",
      "Debugging",
      "Artificial Intelligence Fundamentals",
    ],
  },
  {
    id: "geo-iot",
    title: "Geospatial, IoT & Vision",
    minecraftLabel: "REDSTONE_GIS",
    items: [
      "Geographic Information Systems (GIS)",
      "Geospatial Encoding",
      "WGS84 (EPSG:4326)",
      "IoT Systems",
      "ESP32",
      "MediaPipe Hands",
      "HTML5 Canvas",
      "Client-Side Telemetry",
    ],
  },
  {
    id: "tools",
    title: "Developer & Productivity Tools",
    minecraftLabel: "WORKBENCH",
    items: [
      "Git & GitHub",
      "Visual Studio Code",
      "PyPI Packaging",
      "Microsoft Excel",
      "PowerPoint",
      "Photoshop",
      "CorelDRAW",
      "Tally Prime / ERP 9",
    ],
  },
];

export const competitiveProfiles: CompetitiveProfile[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "ashwinjain8253",
    rating: "1708",
    rankOrBadge: "150+ Solved",
    detail: "Algorithmic problem solving across trees, DP, and graphs",
    snapshotNote: "Snapshot: Nov 21, 2026",
    url: "https://leetcode.com/u/ashwinjain8253/",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "ashwinjain825",
    rating: "1654",
    rankOrBadge: "3-Star Coder",
    detail: "Rated contests and greedy/number-theory challenges",
    snapshotNote: "Snapshot: Nov 21, 2026",
    url: "https://www.codechef.com/users/ashwinjain825",
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    handle: "ashwinjain825",
    rating: "1331",
    rankOrBadge: "Max: Pupil · 300+ Solved",
    detail: "Current rating 1188 (Newbie), Peak 1331 (Pupil)",
    snapshotNote: "Verified via Codeforces API & Nov 2026 resume",
    url: "https://codeforces.com/profile/ashwinjain825",
  },
  {
    id: "github",
    platform: "GitHub",
    handle: "ashwinjain825",
    rating: "450+",
    rankOrBadge: "Contributions (1 Yr)",
    detail: "21 public repositories spanning Python, JS, C++, and GIS",
    snapshotNote: "Snapshot: Nov 21, 2026",
    url: "https://github.com/ashwinjain825",
  },
];
