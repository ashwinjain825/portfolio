export type ProjectCategory =
  | "All"
  | "Web Development"
  | "Python"
  | "AI & Algorithms"
  | "IoT"
  | "Computer Vision"
  | "Geospatial Computing";

export interface ProjectItem {
  id: string;
  slotCode: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  featured: boolean;
  status: string;
  problem: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  pypiUrl?: string;
  accentTone: "emerald" | "lime" | "violet" | "cyan";
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Web Development",
  "Python",
  "AI & Algorithms",
  "Geospatial Computing",
  "IoT",
  "Computer Vision",
];

export const projects: ProjectItem[] = [
  {
    id: "from4",
    slotCode: "CRAFT_01",
    name: "From4",
    subtitle: "Geo-Addressing System",
    category: "Geospatial Computing",
    tags: ["Geospatial Computing", "Web Development"],
    featured: true,
    status: "Under Implementation · Live Prototype",
    problem:
      "Unstructured street addresses make precise location sharing unreliable across rural areas, campuses, and dense urban settlements.",
    solution:
      "Implemented a hierarchical recursive 36×36 grid partitioning algorithm over India's bounding box that converts WGS84 coordinates into memorable 4-word codes at ~10m × 10m precision.",
    highlights: [
      "Recursive 36×36 spatial grid partitioning & dictionary encoding",
      "~10m × 10m cell resolution compatible with WGS84 (EPSG:4326)",
      "Interactive OpenStreetMap & Leaflet.js mapping with Digipin conversion",
      "Privacy-respecting, shareable 4-word location identifiers",
    ],
    technologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Leaflet.js",
      "OpenStreetMap",
      "WGS84 (EPSG:4326)",
    ],
    githubUrl: "https://github.com/ashwinjain825/from4",
    liveUrl: "https://from4.vercel.app",
    accentTone: "emerald",
  },
  {
    id: "syncswitch",
    slotCode: "CRAFT_02",
    name: "SyncSwitch v4.1",
    subtitle: "Smart Home Automation System",
    category: "IoT",
    tags: ["IoT"],
    featured: true,
    status: "Patent Pending · Guided by Dr. Ravi Kumar Mandava",
    problem:
      "Conventional smart switches suffer from single-point failure when Wi-Fi drops or cloud servers become unreachable.",
    solution:
      "Engineered a triple-redundant ESP32 smart switchboard coordinating physical switches, a 38kHz TSOP IR receiver, and cloud WebSocket/REST control with non-blocking millis() state management.",
    highlights: [
      "Triple-redundant control: Physical switches, IR remote, and Cloud (Sinric Pro)",
      "Sub-500ms cloud response with Alexa & Google Assistant integration",
      "MQ-2 gas & smoke safety monitoring with instant buzzer alerts",
      "Firebase RTDB event logging synchronized with NTP timestamps",
    ],
    technologies: [
      "ESP32",
      "C++",
      "Sinric Pro",
      "Firebase RTDB",
      "MQ-2 Sensor",
      "TSOP IR",
      "REST API",
    ],
    githubUrl: "https://github.com/ashwinjain825/syncswitch",
    accentTone: "lime",
  },
  {
    id: "ur1ens",
    slotCode: "CRAFT_03",
    name: "UR1ens",
    subtitle: "URL Shortener & Device Analytics",
    category: "Web Development",
    tags: ["Web Development"],
    featured: true,
    status: "Deployed Platform",
    problem:
      "Basic URL shorteners reveal click counts without capturing real hardware, graphics, and network performance context prior to redirect.",
    solution:
      "Built a Firebase-powered URL shortener generating timestamp-based hexadecimal identifiers with <50ms average redirect speed and a 15+ parameter client telemetry pipeline.",
    highlights: [
      "Timestamp-based hexadecimal short codes (<50ms average redirect)",
      "Captures 15+ parameters: CPU cores, RAM, WebGL GPU, screen, timezone, network RTT",
      "Google OAuth authentication via Firebase Auth for personal link management",
      "Real-time Cloud Firestore visitor analytics & Firebase Hosting SPA rewrites",
    ],
    technologies: [
      "JavaScript",
      "Firebase",
      "Cloud Firestore",
      "Firebase Auth",
      "Google OAuth",
      "REST APIs",
    ],
    githubUrl: "https://github.com/ashwinjain825/UR1ens",
    accentTone: "cyan",
  },
  {
    id: "bigcalc",
    slotCode: "CRAFT_04",
    name: "bigcalc",
    subtitle: "Dependency-Free Mathematical Library",
    category: "Python",
    tags: ["Python"],
    featured: true,
    status: "Published on PyPI · v0.1.5",
    problem:
      "Heavy numerical dependencies like NumPy are overkill for lightweight scripts, constrained runtimes, or transparent mathematical inspection.",
    solution:
      "Authored and published a pure Python math library from scratch—implementing Taylor-series trigonometry, full matrix algebra, and multi-category unit conversions with zero external dependencies.",
    highlights: [
      "Taylor-series trig & inverse trig functions with configurable precision",
      "Matrix multiplication, determinant, inverse, transpose, trace & exponentiation",
      "Unit conversion across 13 categories (length, weight, storage, energy, etc.)",
      "Structured descriptive error dictionaries instead of unhandled crashes",
    ],
    technologies: ["Python", "PyPI Packaging", "Taylor Series", "Matrix Algebra"],
    githubUrl: "https://github.com/ashwinjain825/bigcalc",
    pypiUrl: "https://pypi.org/project/bigcalc/",
    accentTone: "violet",
  },
  {
    id: "seekerkit",
    slotCode: "CRAFT_05",
    name: "SeekerKit",
    subtitle: "Graph Search Algorithms Library",
    category: "AI & Algorithms",
    tags: ["AI & Algorithms", "Python"],
    featured: true,
    status: "Published on PyPI · v1.0.1",
    problem:
      "Re-writing traversal boilerplate across AI coursework, puzzle solvers, and pathfinding prototypes leads to inconsistent interfaces.",
    solution:
      "Created a modular zero-dependency Python package unifying uninformed and informed search behind a consistent SearchResult object and flexible graph adapters.",
    highlights: [
      "Uninformed search: BFS, DFS, Depth-Limited Search (DLS), Uniform-Cost Search (UCS)",
      "Informed search: Greedy Best-First Search (GBFS) and A* Search",
      "Supports both dictionary adjacency lists and lazy callable neighbor functions",
      "Uniform SearchResult exposing is_present, path, cost, and nodes_visited",
    ],
    technologies: ["Python", "PyPI Packaging", "BFS / DFS / UCS", "A* Search"],
    githubUrl: "https://github.com/ashwinjain825/seekerkit",
    pypiUrl: "https://pypi.org/project/seekerkit/",
    accentTone: "emerald",
  },
  {
    id: "visualdraw",
    slotCode: "CRAFT_06",
    name: "VisualDraw",
    subtitle: "Gesture-Controlled Drawing Engine",
    category: "Computer Vision",
    tags: ["Computer Vision", "Web Development"],
    featured: false,
    status: "Live Interactive Demo",
    problem:
      "Touchless creative input usually requires dedicated depth sensors rather than a standard browser webcam.",
    solution:
      "Built a browser-native pixel-grid studio driven by MediaPipe Hands landmarks—mapping right-hand pinch gestures to drawing and left-hand open palm to erasing.",
    highlights: [
      "Real-time MediaPipe multi-hand landmark tracking & live FPS telemetry",
      "Adjustable 5×5 to 50×50 pixel grids with square, circle & diamond brushes",
      "Configurable opacity, pinch sensitivity, eraser size & multi-camera support",
      "Export artwork directly as PNG, JPEG, SVG, or structured JSON",
    ],
    technologies: [
      "HTML5 Canvas",
      "JavaScript",
      "MediaPipe Hands",
      "Tailwind CSS",
      "CSS3",
    ],
    githubUrl: "https://github.com/ashwinjain825/visualdraw",
    liveUrl: "https://ashwinjain825.github.io/visualdraw/",
    accentTone: "cyan",
  },
  {
    id: "egg-engine",
    slotCode: "CRAFT_07",
    name: "EGG Engine",
    subtitle: "Expression to Gate Generator",
    category: "Web Development",
    tags: ["Web Development", "AI & Algorithms"],
    featured: false,
    status: "Live Interactive Demo",
    problem:
      "Verifying Boolean algebra simplifications across truth tables, Karnaugh maps, and gate schematics typically requires juggling multiple disconnected tools.",
    solution:
      "Built a client-side REPL Boolean evaluator that parses logical expressions and renders truth tables, K-Maps, SOP/POS canonical forms, and CSS-drawn gate schematics without SVG libraries.",
    highlights: [
      "Parses AND, OR, NOT, and XOR expressions with real-time syntax trapping",
      "Computes 2ⁿ truth tables and 2-variable Karnaugh Map grids",
      "Extracts canonical Sum of Products (SOP) and Product of Sums (POS)",
      "Synthesizes DOM-based circuit schematics using pure CSS geometry",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Boolean Logic"],
    githubUrl: "https://github.com/ashwinjain825/egg-engine",
    liveUrl: "https://ashwinjain825.github.io/egg-engine/",
    accentTone: "lime",
  },
  {
    id: "mess-portal",
    slotCode: "CRAFT_08",
    name: "IIITDMK Mess Portal",
    subtitle: "Campus Menu & Feedback System",
    category: "Web Development",
    tags: ["Web Development"],
    featured: false,
    status: "Open Source",
    problem:
      "Students needed a fast, mobile-first way to check daily dining schedules across two campus messes and submit meal ratings on the go.",
    solution:
      "Developed a zero-build vanilla ESM web app with time-aware meal auto-expansion, Mess A/B switching, offline fallback menus, and live Cloud Firestore sync.",
    highlights: [
      "Smart time-based auto-expansion for ongoing or next upcoming meals",
      "Instant toggle between Mess A and Mess B with weekday selector bar",
      "Live Firestore visit counters and meal rating submission",
      "Offline-resilient fallback menus and local caching",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript (ESM)", "Firebase Firestore"],
    githubUrl: "https://github.com/ashwinjain825/mess",
    accentTone: "violet",
  },
];
