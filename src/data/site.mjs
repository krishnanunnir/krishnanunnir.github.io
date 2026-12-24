export const site = {
  name: "Krishnanunni R",
  fullName: "Krishnanunni Radhakrishna",
  handle: "bizzaretor",
  domain: "bizzaretor.com",
  url: "https://bizzaretor.com",
  email: "hello@bizzaretor.com",
  resumeEmail: "krishnanunniradhakrishna@gmail.com",
  location: "Bengaluru / Kerala, India",
  shortLocation: "India",
  role: "Software Engineer II",
  company: "Abnormal AI",
  companyUrl: "https://abnormal.ai",
  description:
    "Senior software engineer building high-throughput data platforms, backend systems, and lean open-source tools.",
  socials: {
    github: "https://github.com/krishnanunnir",
    linkedin: "https://www.linkedin.com/in/krishnanunnir",
    x: "https://x.com/bizzaretor",
    cooking: "https://cooking.bizzaretor.com",
    rss: "/feed.xml",
  },
  nav: [
    { label: "Home", href: "/", key: "home" },
    { label: "Projects", href: "/projects/", key: "projects" },
    { label: "Writing", href: "/blog/", key: "blog" },
    { label: "Resume", href: "/resume/", key: "resume" },
  ],
};

export const ledger = [
  { label: "Currently", value: "Software Engineer II, Abnormal AI" },
  { label: "Primary Stack", value: "Python · Django · Go · React · TypeScript" },
  { label: "Experience", value: "7+ years across 4 engineering teams" },
  { label: "Based In", value: "India" },
  { label: "Side Quest", value: "0.7 MB Android apps & AI coding tools" },
];

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "android", label: "Android & TV" },
  { id: "devtools", label: "Developer & AI" },
  { id: "web", label: "Web Platforms" },
  { id: "utilities", label: "Automation & Tools" },
];

export const projects = [
  {
    id: "vulcan-launcher",
    name: "Vulcan Launcher",
    tagline: "A full-featured open-source Android launcher in under 1 MB.",
    description:
      "Grids, gestures, icon packs, widgets, and smart search — engineered from scratch with zero third-party libraries, zero ads, and zero internet permissions. Available on F-Droid and Google Play.",
    category: "android",
    featured: true,
    lead: true,
    year: "2026",
    stack: ["Kotlin", "Android SDK", "Zero Dependencies"],
    metrics: ["0.7 MB APK", "0 permissions", "180+ GitHub ★"],
    liveUrl: "https://vulcanlauncher.dev/",
    liveLabel: "vulcanlauncher.dev",
    repoUrl: "https://github.com/krishnanunnir/vulcan-launcher",
  },
  {
    id: "alloy",
    name: "Alloy",
    tagline: "Web studio to native Android Skia widgets & live wallpapers.",
    description:
      "An HTML/CSS component studio in the browser that compiles straight down to native Android Skia widgets, live wallpapers, and icon themes — running on Android 8+ with zero WebView overhead.",
    category: "android",
    featured: true,
    year: "2026",
    stack: ["Kotlin", "Skia", "TypeScript"],
    metrics: ["Zero WebView", "Android 8+"],
    liveUrl: "https://alloy.vulcanlauncher.dev",
    liveLabel: "alloy.vulcanlauncher.dev",
    repoUrl: "https://github.com/krishnanunnir/alloy",
  },
  {
    id: "tandem",
    name: "Tandem",
    tagline: "A review-first desktop workspace for AI coding agents.",
    description:
      "Wraps the open-source pi coding agent in a cross-platform desktop workspace for macOS, Windows, and Linux with a permission layer, a Rust sandbox, and a diff-centric review UI.",
    category: "devtools",
    featured: true,
    year: "2026",
    stack: ["TypeScript", "Rust", "Electron"],
    metrics: ["macOS · Win · Linux", "Rust Sandbox"],
    liveUrl: "https://artifact.bizzaretor.com/p/tandem",
    liveLabel: "artifact.bizzaretor.com",
    repoUrl: "https://github.com/krishnanunnir/tandem",
  },
  {
    id: "firstcontrib",
    name: "First Contrib",
    tagline: "Find fresh open issues in the GitHub repos you already star.",
    description:
      "A zero-backend, zero-dependency static web tool that scans a GitHub user's starred repositories and surfaces the newest open issues — with shareable links and a beginner-friendly filter.",
    category: "devtools",
    featured: true,
    year: "2020–2026",
    stack: ["JavaScript", "GitHub API", "Static Web"],
    metrics: ["27+ GitHub ★", "Zero Backend"],
    liveUrl: "https://bizzaretor.com/firstcontrib/",
    liveLabel: "bizzaretor.com/firstcontrib",
    repoUrl: "https://github.com/krishnanunnir/firstcontrib",
  },
  {
    id: "rmm",
    name: "Remote Machine Monitor",
    tagline: "Control Linux machines and capture screenshots over Telegram.",
    description:
      "A lightweight Python Telegram bot for troubleshooting remote Linux machines without physical access, complete with strict user and command allowlists, command output streaming, and on-demand screenshots.",
    category: "utilities",
    featured: true,
    year: "2021",
    stack: ["Python", "Telegram Bot API", "Linux"],
    metrics: ["55+ GitHub ★", "Allowlist Security"],
    repoUrl: "https://github.com/krishnanunnir/rmm",
  },
  {
    id: "ember-tv",
    name: "Ember TV",
    tagline: "A small, calm home screen for Android TV and Google TV.",
    description:
      "Built strictly for the D-pad remote — replacing ad-heavy smart TV clutter with a fast, quiet launcher that gets straight to your apps.",
    category: "android",
    featured: false,
    year: "2026",
    stack: ["Kotlin", "Android TV"],
    metrics: ["D-pad Native"],
    repoUrl: "https://github.com/krishnanunnir/ember-tv",
  },
  {
    id: "kino",
    name: "Kino",
    tagline: "A lightweight client for Stremio addons & Nuvio on TV and phones.",
    description:
      "A crisp, fast Netflix-style media client for Android TV and phones designed around low overhead and effortless remote navigation.",
    category: "android",
    featured: false,
    year: "2026",
    stack: ["Kotlin", "Android TV", "Stremio"],
    metrics: ["TV & Phone"],
    repoUrl: "https://github.com/krishnanunnir/kino",
  },
  {
    id: "india-family-tree",
    name: "India Family Tree",
    tagline: "Evidence-graded genealogy & archival research toolkit for India.",
    description:
      "An open-source agent skill and structured research toolkit for tracing Indian family trees across land deeds, electoral rolls, gazettes, and oral history with strict evidence grading.",
    category: "devtools",
    featured: false,
    year: "2026",
    stack: ["Python", "Agent Skills", "Archival Research"],
    metrics: ["Open Toolkit"],
    repoUrl: "https://github.com/krishnanunnir/india-family-tree",
  },
  {
    id: "bifl-in",
    name: "Buy It For Life India",
    tagline: "Curated directory of heirloom-grade, repairable Indian goods.",
    description:
      "A searchable directory celebrating durable, repairable everyday products available in India that are built to last decades.",
    category: "web",
    featured: false,
    year: "2026",
    stack: ["TypeScript", "Next.js"],
    metrics: ["Live Directory"],
    liveUrl: "https://biflin.vercel.app",
    liveLabel: "biflin.vercel.app",
    repoUrl: "https://github.com/krishnanunnir/bifl.in",
  },
  {
    id: "cooking",
    name: "Cooking",
    tagline: "Static recipe manager & meal planner with live calorie tracking.",
    description:
      "A personal kitchen catalog of 24 tested recipes organized by meal size with real-time calorie and macro planning, auto-built to cooking.bizzaretor.com.",
    category: "web",
    featured: false,
    year: "2026",
    stack: ["Python", "Static Site", "GitHub Actions"],
    metrics: ["24 Recipes"],
    liveUrl: "https://cooking.bizzaretor.com",
    liveLabel: "cooking.bizzaretor.com",
    repoUrl: "https://github.com/krishnanunnir/cooking",
  },
  {
    id: "ezhuth",
    name: "Ezhuth.in",
    tagline: "A blogging and social reading platform for Malayalam writers.",
    description:
      "Built to give Malayalam essays, stories, and long-form writing a clean home on the open web outside walled social feeds.",
    category: "web",
    featured: false,
    year: "2020–2025",
    stack: ["JavaScript", "Django", "Malayalam"],
    metrics: ["Open Web"],
    liveUrl: "https://ezhuth.in",
    liveLabel: "ezhuth.in",
    repoUrl: "https://github.com/krishnanunnir/ezhuth.in",
  },
  {
    id: "manre",
    name: "Manre",
    tagline: "Discovery platform for Korean comics & manhwa.",
    description:
      "A React and Django platform launched for 500+ readers featuring paginated search, community submissions, and shareable reading lists.",
    category: "web",
    featured: false,
    year: "2023–2026",
    stack: ["React", "Django", "PostgreSQL"],
    metrics: ["500+ Users"],
    repoUrl: "https://github.com/krishnanunnir/manre",
  },
  {
    id: "reddit-compilation-maker",
    name: "Reddit Compilation Maker",
    tagline: "Generate compilation videos from Reddit threads in one command.",
    description:
      "An automated Python CLI that scrapes top Reddit media threads, stitches clips cleanly, and renders ready-to-upload compilations.",
    category: "utilities",
    featured: false,
    year: "2020",
    stack: ["Python", "FFmpeg", "Reddit API"],
    metrics: ["26+ GitHub ★"],
    repoUrl: "https://github.com/krishnanunnir/reddit-compilation-maker",
  },
];

export const resume = {
  headline: "Senior Software Engineer",
  subheadline: "Python, Django, Go, React & TypeScript",
  summary:
    "Senior software engineer with 7+ years of experience building high-throughput data ingestion frameworks, event-driven backend platforms, and full-stack web products. Specialized in Python, Django, React, and TypeScript, with a track record of turning multi-day engineering workflows into resilient, scalable systems.",
  highlights: [
    { value: "2.8M / day", label: "API calls on DSL ingestion engine (99% success)" },
    { value: "5d → 1d", label: "Integration build time across 20+ platforms" },
    { value: "60% faster", label: "Ops ticket resolution via internal tooling" },
    { value: "2× retention", label: "Worker retention via LLM-powered vetting" },
  ],
  experience: [
    {
      company: "Abnormal AI",
      role: "Software Engineer II",
      period: "Jan 2025 – Present",
      shortPeriod: "2025 – Present",
      summary:
        "Architected a DSL-based SaaS ingestion framework handling 2.8M API calls/day across 20+ identity platforms and built O365 DLP pipelines.",
      tech: ["Python", "Go", "DSL", "Kafka", "Kubernetes"],
      bullets: [
        "Architected and built a Domain Specific Language-based SaaS ingestion framework supporting 20+ identity platforms and 60+ data points; scaled throughput to 2.8M API calls/day at a 99% success rate while slashing integration build times from 5 days to 1 day.",
        "Designed an O365 document ingestion pipeline specifically engineered to detect and mitigate data leaks.",
        "Optimized pipeline data integrity by identifying and resolving underlying data corruption bugs, improving system-wide accuracy by 3%.",
        "Spearheaded team LLM adoption as designated AI Champion, building custom AI-assisted debugging tooling that accelerated local issue resolution.",
      ],
    },
    {
      company: "LevelAI",
      role: "Senior Software Engineer",
      period: "May 2024 – Dec 2024",
      shortPeriod: "2024",
      summary:
        "Refactored the core audio processing pipeline and engineered an asynchronous Pub/Sub ingestion orchestrator.",
      tech: ["Python", "Pub/Sub", "PostgreSQL"],
      bullets: [
        "Refactored the core audio processing pipeline, optimizing database access patterns to substantially reduce total query volume.",
        "Engineered an asynchronous ingestion pipeline for audio files utilizing a Pub/Sub event-driven orchestrator.",
      ],
    },
    {
      company: "Instawork",
      role: "Senior Software Engineer",
      period: "May 2021 – May 2024",
      shortPeriod: "2021 – 2024",
      summary:
        "Led React/DRF architecture revamps for 2,000+ partners, shipped LLM vetting (2× retention), and cut ops handling time by 60%.",
      tech: ["Python", "Django (DRF)", "React", "TypeScript", "PostgreSQL"],
      bullets: [
        "Led the complete revamp of the Time Tracking flow for 2,000+ business partners, migrating the legacy architecture to React and Django REST Framework.",
        "Built an LLM-powered vetting tool to evaluate Professionals, driving a 2× increase in worker retention.",
        "Developed an internal ticket-resolution tool for Community Operations agents, reducing average ticket handling time by 60%.",
        "Implemented strategic pricing levers and overhauled the pricing onboarding flow, reducing average user completion time and boosting lever adoption by 20%.",
        "Pitched, built, and shipped 'Year in Rewind' to over 50,000 active users.",
      ],
    },
    {
      company: "Zoho Corporation",
      role: "Member of Technical Staff",
      period: "Jul 2019 – May 2021",
      shortPeriod: "2019 – 2021",
      summary:
        "Core contributor to on-premise Zoho Creator; built CI/CD static-analysis secret detection and trimmed package size by 8%.",
      tech: ["Java", "Python", "Static Analysis", "REST API", "CI/CD"],
      bullets: [
        "Core contributor to the on-premise implementation of the enterprise low-code platform, Zoho Creator.",
        "Built a custom static-analysis security tool to detect hardcoded IPs, API keys, and credentials, integrating it directly into the CI/CD pipeline via a dedicated REST API.",
        "Audited and pruned legacy product dependencies, optimizing overall build performance and reducing application package size by 8%.",
      ],
    },
  ],
  selectedProjects: [
    {
      name: "Vulcan Launcher",
      url: "https://vulcanlauncher.dev/",
      repo: "https://github.com/krishnanunnir/vulcan-launcher",
      detail:
        "Open-source Android launcher in 0.7 MB with zero third-party libraries and zero internet permissions (180+ GitHub stars, F-Droid & Google Play).",
    },
    {
      name: "Tandem",
      url: "https://artifact.bizzaretor.com/p/tandem",
      repo: "https://github.com/krishnanunnir/tandem",
      detail:
        "Cross-platform desktop workspace (TypeScript/Electron/Rust) for AI coding agents featuring a permission layer, Rust sandbox, and diff-review UI.",
    },
    {
      name: "Manre",
      url: "https://github.com/krishnanunnir/manre",
      repo: "https://github.com/krishnanunnir/manre",
      detail:
        "Built and launched a React/Django Korean-comics discovery platform for 500+ users, featuring paginated search, community submissions, and shareable lists.",
    },
    {
      name: "Remote Machine Monitor",
      url: "https://github.com/krishnanunnir/rmm",
      repo: "https://github.com/krishnanunnir/rmm",
      detail:
        "Python/Telegram bot for troubleshooting remote Linux machines with user and command allowlists, remote execution, and screenshot capture (55+ stars).",
    },
  ],
  skills: [
    { group: "Languages", items: ["Python", "Go", "TypeScript", "JavaScript", "SQL", "Kotlin"] },
    { group: "Frameworks", items: ["Django (DRF)", "React", "Next.js", "Electron"] },
    { group: "Infra & Data", items: ["PostgreSQL", "Kafka", "Kubernetes", "Docker", "Pub/Sub"] },
    { group: "AI Dev", items: ["Claude Code", "Cursor", "pi.dev", "LLM Tooling"] },
  ],
  education: [
    {
      school: "College of Engineering, Trivandrum",
      degree: "B.Tech, Computer Science and Engineering",
      period: "2015 – 2019",
    },
  ],
};
