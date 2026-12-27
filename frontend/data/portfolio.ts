import type {
  BlogPost,
  ExperienceItem,
  PlannedArticle,
  ProjectCaseStudy,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE = {
  name: "Priyanshu Raj",
  shortName: "PR",
  role: "Software Developer",
  tagline: "Full-Stack Engineering · Industrial Digitalization · AI & Automation",
  heroHeadline: "Building Intelligent Software. Connecting Technology With Reality.",
  heroSubheadline:
    "I'm Priyanshu Raj, a Software Developer focused on Full-Stack Engineering, Industrial Digitalization, and AI-powered Applications.",
  intro:
    "I work in the Digitalization department at PPAP Automotive as a Software Developer while pursuing Computer Science Engineering. I enjoy turning complex business and industrial requirements into clean, reliable, production-grade software systems.",
  location: "Faridabad, Haryana, India",
  email: "rajpriyanshu07sep@gmail.com",
  githubUsername: "priyanshurajverma",
  githubUrl: "https://github.com/priyanshurajverma",
  linkedinUrl: "https://www.linkedin.com/in/priyanshu-raj-ba9828291/",
  portfolioUrl: "https://portfolio-management-chi.vercel.app/",
  photoUrl: "/profile.jpeg",
  resumeUrl: "/resume.pdf",
  resumeWebUrl: "/resume.html",
  aboutParagraphs: [
    "I am Priyanshu Raj, a Computer Science Engineering student and Software Developer working in the Digitalization department at PPAP Automotive.",
    "My work sits at the intersection of full-stack software engineering, industrial digitalization, and AI-enabled automation — connecting backend APIs, relational databases, and web dashboards with practical operational workflows.",
    "My long-term goal is to grow into a strong software engineer capable of designing, developing, deploying, and maintaining resilient, production-grade applications end to end.",
  ],
  interests: [
    "Full-stack application development",
    "Backend engineering & API design",
    "Industrial digitalization & IIoT",
    "AI-powered applications & workflow automation",
    "Database architecture & data modeling",
    "System design & software engineering",
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ppap-digitalization",
    company: "PPAP Automotive",
    department: "Digitalization Department",
    role: "Software Developer",
    period: "June 2026 — Present",
    type: "Professional",
    location: "India",
    summary:
      "Contributing to internal software development and industrial digitalization initiatives — building practical business applications, database-backed workflows, and connected monitoring systems.",
    focusAreas: [
      "Internal software development and digital transformation workflows",
      "Business application development and operational dashboards",
      "Database integration and structured relational schema design",
      "Backend API development and service integration",
      "Industrial workflow digitization and production monitoring",
      "Software and industrial system integration (IIoT / PLC pipelines)",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Next.js",
      "PostgreSQL",
      "Industrial IoT",
      "REST APIs",
    ],
  },
  {
    id: "ads-innovation",
    company: "ADS Innovation",
    role: "Full Stack Developer",
    period: "June 2025 — May 31, 2026",
    type: "Professional",
    summary:
      "Worked on full-stack web development, contributing to the architecture and implementation of scalable web solutions and custom web platforms (1 year).",
    focusAreas: [
      "Full-stack web application development",
      "Scalable web architecture and frontend/backend implementation",
      "Custom plugin-free WordPress theme development (contact forms, ads manager, and core features)",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "REST APIs",
      "HTML5",
      "CSS3",
    ],
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    id: "mdu-btech",
    company: "Maharshi Dayanand University, Rohtak",
    role: "B.Tech in Computer Science and Engineering",
    period: "Pursuing",
    type: "Education",
    summary:
      "Undergraduate studies focused on computer science fundamentals, data structures, database management systems, and software engineering.",
    focusAreas: [
      "Core CS fundamentals & software engineering principles",
      "Database systems and relational modeling",
      "Applied full-stack and backend architecture",
    ],
    technologies: ["DSA", "SQL", "Python", "Software Engineering"],
  },
  {
    id: "diploma-cse",
    company: "Raja Jait Singh Government Polytechnic, Faridabad",
    role: "Diploma in Computer Science and Engineering",
    period: "Completed 2025",
    type: "Education",
    summary:
      "Completed diploma studies in Computer Science and Engineering, building foundational programming, web development, and database skills.",
    focusAreas: [
      "Web technologies (HTML, CSS, JavaScript)",
      "Python programming and SQL databases",
      "Foundational computer networks and operating systems",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Python", "MySQL"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Component-driven, accessible, responsive web interfaces.",
    icon: "frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Structured APIs, service logic, and server-side integrations.",
    icon: "backend",
    skills: ["Python", "FastAPI", "Flask", "Django", "Node.js", "REST APIs"],
  },
  {
    id: "database",
    title: "Database Engineering",
    description: "Relational schemas, document stores, and fast caching.",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "ai",
    title: "AI & Automation",
    description: "Local LLMs, OCR pipelines, and intelligent workflow automation.",
    icon: "ai",
    skills: [
      "Ollama",
      "LLM Integrations",
      "AI APIs",
      "OCR Integration",
      "AI Workflow Automation",
      "Intelligent Applications",
    ],
  },
  {
    id: "industrial",
    title: "Industrial Digitalization",
    description: "Shop-floor connectivity, monitoring, and traceability systems.",
    icon: "industrial",
    skills: [
      "Industrial IoT",
      "PLC Integration",
      "Mitsubishi PLC",
      "Machine Monitoring",
      "Production Traceability",
      "Industrial Automation",
      "QR-Based Traceability",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    description: "Linux server hosting, reverse proxies, and cloud deployments.",
    icon: "devops",
    skills: [
      "Ubuntu",
      "Linux",
      "Nginx",
      "PM2",
      "Git",
      "GitHub",
      "Vercel",
      "Cloudflare",
      "Render",
      "Server Deployment",
    ],
  },
];

export const ENGINEERING_APPROACH = [
  {
    step: "01",
    title: "Understand requirements",
    description:
      "Clarify the operational goal, constraints, stakeholders, and edge cases before choosing tools or writing code.",
  },
  {
    step: "02",
    title: "Design architecture",
    description:
      "Model data schemas, API contracts, system boundaries, and failure paths so the solution stays maintainable.",
  },
  {
    step: "03",
    title: "Build the application",
    description:
      "Develop clean, modular backend services and responsive frontend interfaces with strict typing and clear structure.",
  },
  {
    step: "04",
    title: "Integrate systems",
    description:
      "Connect databases, external APIs, AI models, or industrial PLC/IIoT gateways reliably with validation at boundaries.",
  },
  {
    step: "05",
    title: "Test and deploy",
    description:
      "Verify end-to-end flows, handle errors gracefully, and deploy using Ubuntu/Nginx/PM2 or managed platforms like Vercel.",
  },
  {
    step: "06",
    title: "Monitor and optimize",
    description:
      "Review logs, improve query and UI performance, and refine workflows based on real operational feedback.",
  },
];

export const CURRENTLY_EXPLORING = [
  {
    title: "Data Structures & Algorithms",
    detail: "Strengthening problem-solving fundamentals and algorithmic thinking.",
  },
  {
    title: "Software Engineering",
    detail: "Clean architecture, maintainable codebases, testing, and review discipline.",
  },
  {
    title: "System Design",
    detail: "Understanding scalability, caching, queues, and reliable service design.",
  },
  {
    title: "Open Source Contributions",
    detail: "Reading production repositories and contributing practical fixes.",
  },
  {
    title: "AI Agents",
    detail: "Exploring tool-using LLM workflows, local models with Ollama, and automation.",
  },
  {
    title: "Scalable Backend Architecture",
    detail: "Designing resilient FastAPI/Node.js services backed by PostgreSQL and Redis.",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ehs-permit-to-work",
    title: "EHS & Permit to Work Platform",
    tagline: "Digital safety management and structured Permit to Work workflows.",
    description:
      "A digital platform designed to streamline industrial Environment, Health & Safety (EHS) operations and Permit to Work approval workflows with PostgreSQL-backed tracking.",
    category: "Enterprise Software",
    status: "Internal",
    kind: "Professional",
    featured: true,
    technologies: ["Next.js", "Python", "FastAPI", "PostgreSQL", "REST APIs"],
    image: "/projects/ehs-dashboard-demo.png",
    imageNote: "Representative UI showcase with fictional demo data — confidential company screens and figures are excluded.",
    overview:
      "A digital platform built around industrial safety management and Permit to Work (PTW) processes, replacing fragmented paper-based tracking with structured digital workflows, role-based access, and centralized reporting.",
    problemStatement:
      "Manual permit approvals create delays, reduce visibility into active or overdue work permits, and make auditing historical safety records slow and error-prone.",
    solution:
      "Structured the permit lifecycle into a database-backed web application supporting permit creation, staged approval workflows, pending and closed tracking, and a centralized EHS dashboard.",
    architecture: {
      summary:
        "Layered full-stack architecture separating the web dashboard, REST API validation layer, and normalized PostgreSQL persistence.",
      flow: [
        { label: "Web Dashboard", detail: "Permit forms & EHS tracking UI" },
        { label: "Auth & RBAC", detail: "User authentication & roles" },
        { label: "Backend API", detail: "Workflow & validation logic" },
        { label: "PostgreSQL", detail: "Structured permit & audit records" },
        { label: "Operational Reports", detail: "Pending & closed summaries" },
      ],
    },
    keyFeatures: [
      "Work permit creation with structured safety fields",
      "Permit approval workflow management",
      "Pending, active, and closed permit status tracking",
      "Centralized EHS overview dashboard",
      "User authentication",
      "PostgreSQL relational integration",
      "Operational reporting views",
    ],
    myContribution: [
      "Designed and implemented core full-stack application workflows",
      "Modeled PostgreSQL tables for permit lifecycles and status history",
      "Built REST APIs for permit creation, approvals, and status queries",
      "Created responsive dashboard views for monitoring open and closed permits",
    ],
    challenges: [
      "Keeping permit state transitions consistent and auditable across roles",
      "Designing clear, uncluttered forms that work smoothly for safety teams",
      "Structuring confidential internal data cleanly without over-exposing records",
    ],
    screenshots: [
      {
        src: "/projects/ehs-dashboard-demo.png",
        alt: "EHS and Permit to Work conceptual dashboard mockup",
        caption: "Representative EHS & Permit to Work dashboard UI created with fictional demo data (real internal company screens and figures are kept private).",
      },
    ],
    futureImprovements: [
      "Automated escalation reminders for overdue pending permits",
      "Digital signatures and downloadable compliance audit packets",
      "Enhanced analytics for recurring hazard categories",
    ],
  },
  {
    slug: "industrial-iot-production-monitoring",
    title: "Industrial IoT & Production Monitoring",
    tagline: "Connecting PLC machine data with validation logic, QR traceability, and live dashboards.",
    description:
      "An industrial digitalization architecture bridging shop-floor PLC/machine signals with software validation, PostgreSQL storage, PASS/NG decision logic, QR traceability, and web dashboards.",
    category: "Industrial & IIoT",
    status: "In Development",
    kind: "Professional",
    featured: true,
    technologies: [
      "Python",
      "PostgreSQL",
      "Mitsubishi PLC",
      "Industrial IoT",
      "QR Traceability",
      "Web Dashboards",
    ],
    image: "/projects/production-monitoring.jpg",
    imageNote: "Conceptual UI mockup using sample data — live factory machine data and client details are omitted.",
    overview:
      "An industrial digitalization solution engineered to capture real-time machine signals, validate part/process conditions, persist structured inspection records, and generate QR-linked traceability data.",
    problemStatement:
      "Isolated machines and manual inspection logs make end-to-end part traceability difficult and prevent fast detection of quality or process anomalies on the shop floor.",
    solution:
      "Designed a deterministic pipeline linking shop-floor PLC/machine telemetry through an IIoT gateway into a Python validation service, PostgreSQL database, PASS/NG logic, QR generation, and web dashboard.",
    architecture: {
      summary:
        "End-to-end industrial data pipeline from physical machine control to operator-facing traceability dashboards.",
      flow: [
        { label: "PLC / Machine", detail: "Mitsubishi PLC & shop-floor signals" },
        { label: "IIoT Gateway", detail: "Reliable data acquisition bridge" },
        { label: "Validation App", detail: "Python ingestion & checks" },
        { label: "Database", detail: "PostgreSQL time-stamped logs" },
        { label: "PASS / NG Logic", detail: "Rule-based quality classification" },
        { label: "QR Generation", detail: "Part-level traceability IDs" },
        { label: "Traceability Dashboard", detail: "Live status & lookup UI" },
      ],
    },
    keyFeatures: [
      "Structured PLC / machine data ingestion pipeline",
      "Python-based validation and rule evaluation service",
      "Deterministic PASS / NG status classification",
      "PostgreSQL persistence for production traceability logs",
      "QR code generation mapped to recorded production records",
      "Web-based monitoring and traceability dashboard",
    ],
    myContribution: [
      "Worked on backend validation services and database integration",
      "Modeled production event and traceability schemas in PostgreSQL",
      "Connected PASS/NG decision outputs with QR generation and dashboard views",
    ],
    challenges: [
      "Handling intermittent hardware/network disconnects gracefully without corrupting records",
      "Ensuring deterministic ordering between PLC reads, validation checks, and database writes",
      "Keeping the operator-facing traceability interface simple and unambiguous",
    ],
    screenshots: [
      {
        src: "/projects/production-monitoring.jpg",
        alt: "Industrial IoT and Production Monitoring conceptual dashboard",
        caption: "Conceptual UI visual illustrating PLC gateway connectivity, hourly production output, PASS/NG breakdown, and QR traceability logs (sample data).",
      },
    ],
    futureImprovements: [
      "Queue-based buffering (Redis) for higher-throughput machine bursts",
      "Structured alerting when consecutive NG patterns occur",
      "Historical shift-level diagnostic views",
    ],
  },
  {
    slug: "adhrit-technologies",
    title: "Adhrit Technologies",
    tagline: "Web platform for industrial automation, machine retrofitting, and IIoT solutions.",
    description:
      "A modern corporate technology website presenting industrial automation, machine retrofitting, IIoT connectivity, vision systems, and industrial software offerings.",
    category: "Web Platform",
    status: "Live",
    kind: "Client / Collaboration",
    featured: true,
    technologies: ["React.js", "Next.js", "Tailwind CSS", "FastAPI", "IIoT"],
    image: "/projects/adhrit.png",
    liveUrl: "https://www.adhrittechnologies.in/",
    overview:
      "A live web presence for Adhrit Technologies communicating technical capabilities across industrial automation, machine retrofitting, vision systems, and Industrial IoT digitalization.",
    problemStatement:
      "Industrial technology teams often struggle to present complex automation and IIoT capabilities clearly to decision-makers on modern web devices.",
    solution:
      "Built a clean, structured, responsive web platform organizing services around clear engineering domains — automation, retrofitting, IIoT, vision systems, and custom industrial software.",
    keyFeatures: [
      "Structured service presentation across automation and IIoT domains",
      "Responsive layout tuned for desktop and mobile visitors",
      "Clean visual hierarchy suited to technical B2B audiences",
      "Inquiry workflow integration",
    ],
    myContribution: [
      "Developed frontend layouts, reusable UI sections, and responsive styling",
      "Structured technical content covering IIoT, retrofitting, and vision systems",
      "Supported deployment and production verification",
    ],
    challenges: [
      "Balancing deep industrial terminology with approachable, scannable layout structure",
      "Keeping page structure fast and readable across varied screen sizes",
    ],
    screenshots: [
      {
        src: "/projects/adhrit.png",
        alt: "Adhrit Technologies homepage screenshot",
        caption: "Live website interface for Adhrit Technologies.",
      },
    ],
    futureImprovements: [
      "Detailed technical capability sheets and downloadable brochures",
      "Interactive solution architecture previews",
    ],
  },
  {
    slug: "my99apps",
    title: "My99Apps",
    tagline: "Online utility platform providing digital file-processing and productivity tools.",
    description:
      "A web-based utility platform bringing together productivity and digital file-processing tools across image, PDF, audio, and video workflows.",
    category: "Web Platform",
    status: "Live",
    kind: "Personal",
    featured: true,
    technologies: ["React.js", "Node.js", "JavaScript", "Tailwind CSS", "REST APIs"],
    image: "/projects/my99apps.png",
    liveUrl: "https://my99apps.com/",
    overview:
      "My99Apps is a unified online utility website designed so users can complete everyday digital file-processing and productivity tasks in one clean browser interface.",
    problemStatement:
      "Simple file conversion and editing tasks often require installing heavy software or navigating cluttered, inconsistent single-purpose websites.",
    solution:
      "Created a centralized, fast-loading web platform grouping utility workflows under a consistent UI pattern and straightforward navigation.",
    keyFeatures: [
      "Unified hub for digital file-processing and productivity utilities",
      "Consistent interface patterns across tool pages",
      "Responsive design usable on desktop and mobile browsers",
      "Clean categorization for quick tool discovery",
    ],
    myContribution: [
      "Built the web application structure and reusable tool layouts",
      "Integrated backend processing endpoints and frontend state flows",
      "Managed deployment and ongoing UX refinement",
    ],
    challenges: [
      "Maintaining consistent usability across diverse utility workflows",
      "Balancing quick page loads with clear input/output states for file tasks",
    ],
    screenshots: [
      {
        src: "/projects/my99apps.png",
        alt: "My99Apps platform screenshot",
        caption: "My99Apps online utility platform interface.",
      },
    ],
    futureImprovements: [
      "Keyboard-friendly quick search across tools",
      "Expanded batch-processing capabilities where appropriate",
    ],
  },
  {
    slug: "ai-content-automation",
    title: "AI-Powered Content Automation",
    tagline: "Experimental automation workflows for AI-assisted content generation and management.",
    description:
      "An automation platform exploring AI-generated content workflows, structured content management, and multi-platform social publishing pipelines.",
    category: "AI & Automation",
    status: "Experimental",
    kind: "Personal",
    featured: true,
    technologies: [
      "Python",
      "FastAPI",
      "Ollama",
      "LLM Integrations",
      "AI APIs",
      "Next.js",
    ],
    image: "/projects/ai.png",
    imageNote: "Experimental workspace preview — active feature set evolves as workflows are tested.",
    overview:
      "An experimental platform exploring how local and API-based LLMs can streamline drafting, structuring, reviewing, and organizing social media content inside a single workflow.",
    problemStatement:
      "Creating consistent multi-platform technical or product content requires repetitive formatting, adaptation, and scheduling work across channels.",
    solution:
      "Built modular AI-assisted workflow components that turn core topics or drafts into platform-adapted content candidates inside a structured review queue.",
    architecture: {
      summary:
        "Pipeline combining structured prompt templates, LLM providers (local Ollama or AI APIs), and content review storage.",
      flow: [
        { label: "Topic Input", detail: "Core idea or technical note" },
        { label: "Prompt Builder", detail: "Platform-specific templates" },
        { label: "LLM Engine", detail: "Ollama / AI API generation" },
        { label: "Review Queue", detail: "Human-in-the-loop editing" },
        { label: "Content Workflow", detail: "Organized multi-platform drafts" },
      ],
    },
    keyFeatures: [
      "AI-assisted draft generation workflows",
      "Structured content management pipeline",
      "Support for experimenting with LLM APIs and local Ollama models",
      "Multi-platform formatting adaptations",
    ],
    myContribution: [
      "Designed automation workflow concepts and prompt pipelines",
      "Built Python integration layers for LLM generation and content handling",
      "Structured review-first UX so generated content stays accurate",
    ],
    challenges: [
      "Keeping generated technical content accurate and free from vague filler",
      "Handling latency and inconsistent formatting across different LLM models",
    ],
    futureImprovements: [
      "Strict structured JSON output validation across providers",
      "Richer human approval states and revision history",
      "Scheduled publishing integrations where APIs permit",
    ],
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    tagline: "Personal engineering portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    description:
      "My own developer portfolio redesigned around engineering clarity — featuring dark/light theming, dynamic project case studies, live GitHub integration, blog architecture, SEO metadata, and a validated contact API.",
    category: "Developer Tools",
    status: "Live",
    kind: "Personal",
    featured: true,
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    image: "/projects/portfolio.png",
    liveUrl: "https://portfolio-management-chi.vercel.app/",
    githubUrl: "https://github.com/priyanshurajverma",
    overview:
      "Designed and engineered as a recruiter-ready technical identity showcasing real projects, industrial digitalization experience, writing roadmap, and live GitHub activity.",
    problemStatement:
      "The earlier version had Tailwind v4 styling bugs (invisible skill bars), placeholder resume downloads, no case study pages, limited SEO, and unauthenticated admin API endpoints.",
    solution:
      "Refactored the design system with dark-first sky-blue tokens plus light mode toggle, replaced fake percentage bars with categorized capabilities, built dynamic `/projects/[slug]` pages, added server-side GitHub API fetching, dynamic sitemap/robots, and hardened API routes.",
    keyFeatures: [
      "Dark obsidian default theme with Sky-blue accent + Light mode toggle",
      "Dynamic case study pages with architecture pipeline diagrams",
      "Filterable and searchable projects explorer",
      "Server-side public GitHub API integration (no exposed tokens)",
      "Blog system distinguishing published posts from planned topics",
      "Dynamic sitemap.xml, robots.txt, Open Graph, and JSON-LD schema",
      "Validated contact API with HTML escaping and SMTP integration",
      "Hardened admin session cookie authentication",
    ],
    myContribution: [
      "Architected and built the complete Next.js App Router frontend and API layer",
      "Audited and resolved Tailwind v4 token, security, SEO, and UX issues",
      "Authored structured portfolio data and case study documentation",
    ],
    challenges: [
      "Preventing hydration mismatches with theme persistence and animations",
      "Keeping GitHub API integration resilient against rate limits without exposing secrets",
      "Maintaining strict honesty in content with zero fabricated stats or claims",
    ],
    screenshots: [
      {
        src: "/projects/portfolio.png",
        alt: "Developer Portfolio screenshot",
        caption: "Developer Portfolio web application.",
      },
    ],
    futureImprovements: [
      "Publish full markdown articles for all 7 planned engineering topics",
      "Add dedicated verified screenshots for internal/experimental projects where permitted",
      "Migrate optional admin CMS storage to PostgreSQL for serverless persistence",
    ],
  },
  // Additional verified live projects preserved from existing portfolio
  {
    slug: "eraser-magic",
    title: "Eraser Magic",
    tagline: "Web tool for removing unwanted objects, watermarks, and backgrounds.",
    description:
      "AI-powered browser utility designed to remove unwanted objects, watermarks, and backgrounds from images, PDFs, and videos.",
    category: "AI & Automation",
    status: "Live",
    kind: "Personal",
    featured: false,
    technologies: ["Next.js", "Tailwind CSS", "AI APIs"],
    image: "/projects/erasermagic.png",
    liveUrl: "https://erasermagic.com/",
    overview:
      "A live web application focused on clean, accessible media editing workflows directly inside the browser.",
    problemStatement:
      "Removing distracting objects or backgrounds typically demands complex desktop editing software.",
    solution:
      "Provided a simple upload-and-process web interface built with Next.js and Tailwind CSS.",
    keyFeatures: [
      "Browser-based media cleanup workflows",
      "Responsive layout across devices",
      "Focused single-task user experience",
    ],
    myContribution: [
      "Built the frontend application and responsive UI workflows",
      "Deployed and maintained the live web app",
    ],
    challenges: [
      "Keeping upload and processing feedback clear during async operations",
    ],
    screenshots: [
      {
        src: "/projects/erasermagic.png",
        alt: "Eraser Magic website screenshot",
        caption: "Eraser Magic live interface.",
      },
    ],
    futureImprovements: [
      "Side-by-side before/after comparison slider",
      "Expanded format compatibility",
    ],
  },
  {
    slug: "voyage-sifter",
    title: "Voyage Sifter",
    tagline: "Flight search and comparison web platform.",
    description:
      "A web application for searching and comparing round-trip and one-way flight options cleanly.",
    category: "Web Platform",
    status: "Live",
    kind: "Personal",
    featured: false,
    technologies: ["React.js", "Next.js", "REST APIs"],
    image: "/projects/voyagesifter.jpg",
    liveUrl: "https://voyagesifter.com/",
    overview:
      "A travel utility web platform focused on clean flight discovery and fare comparison UX.",
    problemStatement:
      "Comparing flight itineraries often feels cluttered and slow across heavy booking portals.",
    solution:
      "Structured a clean React/Next.js interface focused on straightforward search inputs and readable results.",
    keyFeatures: [
      "One-way and round-trip search flows",
      "API-driven itinerary filtering",
      "Responsive mobile-friendly layout",
    ],
    myContribution: [
      "Implemented search flows, responsive result cards, and API integration",
    ],
    challenges: [
      "Presenting multi-leg itinerary options clearly on narrow mobile screens",
    ],
    screenshots: [
      {
        src: "/projects/voyagesifter.jpg",
        alt: "Voyage Sifter screenshot",
        caption: "Voyage Sifter flight search interface.",
      },
    ],
    futureImprovements: [
      "Saved searches and flexible-date comparison views",
    ],
  },
  {
    slug: "all-in-one-downloader",
    title: "All-in-One Downloader",
    tagline: "Web tool for media download and audio extraction workflows.",
    description:
      "A streamlined online utility for downloading supported videos and extracting audio via an Express API backend.",
    category: "Web Platform",
    status: "Live",
    kind: "Personal",
    featured: false,
    technologies: ["Next.js", "Node.js", "REST APIs"],
    image: "/projects/allinone.png",
    liveUrl: "https://allinonevideodownload.com/",
    overview:
      "A fast, distraction-free media utility built on Next.js and Express-style REST endpoints.",
    problemStatement:
      "Many web downloaders are cluttered with confusing steps and poor mobile usability.",
    solution:
      "Built a clean paste-and-fetch workflow with straightforward feedback states.",
    keyFeatures: [
      "Simple URL input and format selection UX",
      "API-backed media metadata handling",
      "Responsive cross-device layout",
    ],
    myContribution: [
      "Developed frontend interface, API integration, and deployment setup",
    ],
    challenges: [
      "Handling unsupported URLs and upstream failures with clear error messages",
    ],
    screenshots: [
      {
        src: "/projects/allinone.png",
        alt: "All-in-One Downloader screenshot",
        caption: "All-in-One Downloader live web app.",
      },
    ],
    futureImprovements: [
      "Stronger rate-limiting and input validation messaging",
    ],
  },
  {
    slug: "vaurdin",
    title: "Vaurdin",
    tagline: "Modern web platform emphasizing refined UI/UX and clean architecture.",
    description:
      "A web platform built with Next.js and Tailwind CSS focused on visual hierarchy, speed, and maintainability.",
    category: "Web Platform",
    status: "Live",
    kind: "Client / Collaboration",
    featured: false,
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/projects/vaurdin.jpg",
    liveUrl: "https://www.vaurdin.in/",
    overview:
      "A production website crafted with structured component architecture and clean visual polish.",
    problemStatement:
      "Needed a crisp, maintainable web presence that looks sharp on both desktop and mobile screens.",
    solution:
      "Designed and implemented modular sections using Next.js and Tailwind CSS.",
    keyFeatures: [
      "Refined typography and visual hierarchy",
      "Responsive component architecture",
      "Production deployment",
    ],
    myContribution: [
      "Built UI components, responsive layouts, and deployment workflow",
    ],
    challenges: [
      "Keeping animations subtle while maintaining crisp responsiveness",
    ],
    screenshots: [
      {
        src: "/projects/vaurdin.jpg",
        alt: "Vaurdin website screenshot",
        caption: "Vaurdin live web platform.",
      },
    ],
    futureImprovements: [
      "Expanded case-study sections and structured SEO schema",
    ],
  },
];

export const PUBLISHED_BLOGS: BlogPost[] = [
  {
    slug: "ai-boom-2026-everyday-life",
    title: "AI Boom in 2026: How Artificial Intelligence is Changing Everyday Life",
    excerpt:
      "Artificial Intelligence is no longer a futuristic concept — from coding assistants to automated workflows, it is reshaping how we build software and solve everyday problems.",
    category: "AI & Automation",
    tags: ["AI", "Automation", "Software Engineering"],
    date: "2026-05-05",
    readTime: "4 min read",
    coverImage: "/projects/ai.png",
    externalUrl:
      "https://medium.com/@techinfintrix/how-ai-is-transforming-everyday-life-in-2026-what-you-need-to-know-3dbedcc82cd5",
    content: `## AI is Everywhere Now

In recent months, AI tools have grown rapidly in practical adoption. Whether it's content creation, coding assistance, or customer support workflows, AI is reducing repetitive manual effort and helping teams focus on higher-value decisions.

Teams are adopting AI to:

- Automate repetitive operational tasks
- Improve support and search experiences
- Analyze large datasets quickly

## AI in the Tech Industry

Developers increasingly use AI tools alongside strong engineering fundamentals to prototype, debug, and refactor code faster. AI copilots help accelerate boilerplate work while engineers remain responsible for architecture, correctness, and security.

Startups and small teams are also leveraging AI to:

- Build software products faster
- Reduce repetitive operational costs
- Ship intelligent features earlier

## AI in Daily Life

Even behind the scenes, AI shapes everyday software experiences:

- Smarter recommendations and semantic search
- Voice and chat-based assistants
- Context-aware workflow automation

AI is steadily becoming a standard software infrastructure layer rather than a standalone novelty.`,
  },
];

export const PLANNED_ARTICLES: PlannedArticle[] = [
  {
    title: "Connecting Industrial PLC Data With Web Applications",
    category: "Industrial IoT",
    summary:
      "Architectural walkthrough of reading shop-floor PLC signals safely and exposing structured data to web dashboards.",
    tags: ["PLC", "Mitsubishi PLC", "IIoT", "Python"],
  },
  {
    title: "Building a Permit to Work Management System",
    category: "Enterprise Software",
    summary:
      "Lessons from structuring approval states, audit logs, and EHS tracking tables in PostgreSQL.",
    tags: ["EHS", "PTW", "PostgreSQL", "Workflow"],
  },
  {
    title: "Designing REST APIs With FastAPI",
    category: "Backend Engineering",
    summary:
      "Clean routing, Pydantic validation, error contracts, and maintainable project layout for FastAPI services.",
    tags: ["FastAPI", "Python", "REST API"],
  },
  {
    title: "Deploying Multiple Applications on Ubuntu",
    category: "DevOps",
    summary:
      "Practical setup using Linux processes, PM2, Nginx reverse proxies, and TLS certificates.",
    tags: ["Ubuntu", "Nginx", "PM2", "Linux"],
  },
  {
    title: "PostgreSQL Architecture for Industrial Applications",
    category: "Databases",
    summary:
      "Schema modeling, indexing, timestamps, and data integrity patterns for traceability and operational logs.",
    tags: ["PostgreSQL", "Database Design", "SQL"],
  },
  {
    title: "Building AI-Powered Automation Workflows",
    category: "AI & Automation",
    summary:
      "Combining local Ollama models or AI APIs with structured validation and human-in-the-loop review.",
    tags: ["Ollama", "LLM", "Automation"],
  },
  {
    title: "Industrial IoT and Production Traceability",
    category: "Industrial IoT",
    summary:
      "Connecting PASS/NG validation logic with QR generation for reliable part-level traceability.",
    tags: ["IIoT", "QR Traceability", "Monitoring"],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getPublishedBlogBySlug(slug: string): BlogPost | undefined {
  return PUBLISHED_BLOGS.find((b) => b.slug === slug);
}
