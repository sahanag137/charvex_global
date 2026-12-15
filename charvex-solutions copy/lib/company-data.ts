// ============================================================
// CHARVEX GLOBAL LLP — VERIFIED COMPANY DATA & CONTENT LAYER
// Grounded strictly in verified company records and portfolio data.
// ============================================================

export interface ServiceItem {
  id: string
  number: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  capabilities: string[]
  technologies: string[]
  benefits: string[]
  visualType: "web" | "erp" | "ml" | "design" | "ai" | "devops"
}

export interface ProjectItem {
  slug: string
  name: string
  category: "Education & EdTech" | "Business & Enterprise"
  subCategory: string
  description: string
  deliverables: string[]
  technologies: string[]
  href?: string
  destinationLabel?: string
  featured?: boolean
  accentColor: string
}

export interface LeadershipMember {
  name: string
  role: string
  bio: string
  initials: string
  focusAreas: string[]
}

export interface TestimonialItem {
  quote: string
  name: string
  context: string
}

export interface JourneyMilestone {
  date: string
  phase: string
  title: string
  description: string
  highlight?: string
  href?: string
  linkLabel?: string
}

export interface JobRole {
  id: string
  title: string
  department: string
  type: string
  location: string
  summary: string
  skills: string[]
}

export const companyInfo = {
  legalName: "Charvex Global LLP",
  brandName: "Charvex Global",
  llpin: "ACW-4414",
  establishedDate: "May 2, 2025",
  incorporatedDate: "March 17, 2026",
  roc: "Registrar of Companies (RoC), Bengaluru",
  headquarters: {
    line1: "15th A Cross, Near JP Park Backgate, BNS Layout",
    line2: "Mathikere, Yeshwanthpur, Bengaluru, Karnataka 560054",
    short: "Bengaluru, Karnataka, India",
  },
  contact: {
    supportEmail: "support@charvexglobal.com",
    generalEmail: "info@charvexglobal.com",
    hrEmail: "hr@charvexglobal.com",
    companyPhone: "+91 94823 50233",
    companyPhoneRaw: "+919482350233",
    ceoPhone: "+91 63634 85061",
    whatsappUrl: "https://wa.me/919482350233",
  },
  portals: {
    website: "https://www.charvexglobal.com",
    journeyExternal: "https://journey.charvexglobal.com",
    coursesExternal: "https://courses.charvexglobal.com",
    botExternal: "https://bot.charvexglobal.com",
  },
  introStatement: "Technology should make possibilities limitless.",
  introDescription:
    "Charvex Global LLP is a Bengaluru-based IT services and technology consulting company operating at the intersection of software engineering, artificial intelligence, ERP systems, and purposeful design. We build digital ecosystems that help businesses and institutions think bigger, work smarter, and grow faster.",
  vision:
    "To be a trusted international technology partner recognized for crafting intelligent software ecosystems, scalable enterprise platforms, and human-centered digital experiences.",
  mission:
    "To empower organizations with modern web engineering, practical AI, custom ERP infrastructure, and refined UI/UX design — delivering measurable operational clarity without unnecessary complexity.",
  values: [
    {
      number: "01",
      title: "Engineering Precision",
      description:
        "Clean architecture, type-safe codebases, and cloud-ready infrastructure designed for reliability and long-term maintainability.",
    },
    {
      number: "02",
      title: "Design with Purpose",
      description:
        "Interfaces shaped around clarity, accessibility, and brand authority so complex workflows feel effortless to real users.",
    },
    {
      number: "03",
      title: "Practical Intelligence",
      description:
        "Applying machine learning, data science, and automation where they solve concrete operational bottlenecks and unlock insight.",
    },
    {
      number: "04",
      title: "Transparent Partnership",
      description:
        "Direct collaboration with leadership and engineering teams from initial discovery through deployment and ongoing evolution.",
    },
  ],
} as const

export const servicesData: ServiceItem[] = [
  {
    id: "web-development",
    number: "01",
    title: "Web Development",
    shortTitle: "Web Dev",
    tagline: "High-performance web applications & digital platforms",
    description:
      "Full-stack web engineering built with Next.js, React, and TypeScript. From institutional digital flagships to custom portals and web applications, we deliver responsive, accessible, SEO-ready products built for speed and scale.",
    capabilities: [
      "Next.js & React App Router architecture",
      "REST & API route development",
      "Responsive mobile-first frontends",
      "Content & portal management systems",
      "Core Web Vitals & SEO optimization",
      "Cloud deployment & edge caching",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
    benefits: [
      "Fast page loads and smooth Core Web Vitals",
      "Clean modular architecture ready for growth",
      "Consistent desktop, tablet, and mobile experiences",
    ],
    visualType: "web",
  },
  {
    id: "erp-systems",
    number: "02",
    title: "ERP Systems",
    shortTitle: "ERP",
    tagline: "Unified operational software tailored to institutions & enterprises",
    description:
      "Custom Enterprise Resource Planning and School Management platforms tailored around how your organization actually operates — unifying admissions, academics, finance, attendance, staff workflows, and reporting under one roof.",
    capabilities: [
      "School & institutional management modules",
      "Role-based access control & security",
      "Fee, billing & financial tracking",
      "Attendance & academic workflows",
      "Real-time administrative dashboards",
      "Data migration & structured reporting",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "RBAC"],
    benefits: [
      "Eliminates disconnected spreadsheets and manual silos",
      "Gives administrators clear real-time operational visibility",
      "Tailored to institutional and Indian business workflows",
    ],
    visualType: "erp",
  },
  {
    id: "machine-learning",
    number: "03",
    title: "Machine Learning",
    shortTitle: "ML",
    tagline: "Predictive & analytical models built for real workflows",
    description:
      "Practical machine learning pipelines engineered to classify, forecast, and uncover patterns in operational data — bridging experimentation and production deployment cleanly.",
    capabilities: [
      "Predictive forecasting & regression models",
      "Natural Language Processing (NLP)",
      "Classification & recommendation systems",
      "Feature engineering & evaluation",
      "Model serving APIs & integration",
      "Anomaly & pattern detection",
    ],
    technologies: ["Python", "scikit-learn", "TensorFlow", "PyTorch", "FastAPI", "Pandas"],
    benefits: [
      "Turns historical records into actionable foresight",
      "Automates repetitive categorization and scoring",
      "Integrated directly into your existing web platforms",
    ],
    visualType: "ml",
  },
  {
    id: "ui-ux-design",
    number: "04",
    title: "UI/UX Design & Branding",
    shortTitle: "UI/UX",
    tagline: "Editorial clarity, design systems & memorable brand identities",
    description:
      "Cohesive digital identity and interface engineering that elevate how clients experience your brand. We build comprehensive design systems, interactive prototypes, and refined visual narratives.",
    capabilities: [
      "Brand identity & visual direction",
      "Tokenized UI design systems",
      "Wireframing & interactive prototyping",
      "Responsive layout & grid architecture",
      "Micro-interaction & motion design",
      "WCAG-conscious accessible typography",
    ],
    technologies: ["Figma", "Design Systems", "Framer Motion", "CSS Grid", "SVG Motion", "WCAG"],
    benefits: [
      "Elevates brand credibility from the first interaction",
      "Unified visual language across every customer touchpoint",
      "Higher clarity and lower friction in user flows",
    ],
    visualType: "design",
  },
  {
    id: "ai-data-science",
    number: "05",
    title: "AI & Data Science",
    shortTitle: "AI & Data",
    tagline: "Conversational intelligence, analytics & modern AI integration",
    description:
      "Data pipelines, interactive analytics dashboards, and intelligent assistant integrations (including conversational bots and LLM workflows) that surface answers and power smarter decisions.",
    capabilities: [
      "Conversational AI & intelligent assistants",
      "Data pipelines & ETL engineering",
      "Executive analytics & KPI visualization",
      "Document & knowledge retrieval workflows",
      "AI-assisted customer & student support",
      "Structured telemetry & reporting",
    ],
    technologies: ["Python", "AI APIs", "RAG Workflows", "SQL", "Recharts", "Next.js"],
    benefits: [
      "Faster answers across complex organizational knowledge",
      "Clear visual reporting for leadership decisions",
      "Always-on intelligent assistant capabilities",
    ],
    visualType: "ai",
  },
  {
    id: "automation-devops",
    number: "06",
    title: "Automation & DevOps",
    shortTitle: "DevOps",
    tagline: "Reliable cloud infrastructure, CI/CD & workflow automation",
    description:
      "Streamlined deployment pipelines, cloud infrastructure architecture, and business workflow automation designed to eliminate manual deployment risk and keep systems resilient.",
    capabilities: [
      "CI/CD build & deployment automation",
      "Cloud hosting & domain architecture",
      "Containerized environments",
      "Automated alerts & workflow triggers",
      "Performance monitoring & uptime readiness",
      "Security configuration & backups",
    ],
    technologies: ["GitHub Actions", "Docker", "Cloud Infrastructure", "Vercel", "Linux", "Automation"],
    benefits: [
      "Predictable, repeatable software releases",
      "Lower operational overhead for growing teams",
      "Resilient, secure production deployments",
    ],
    visualType: "devops",
  },
]

export const afravexData = {
  name: "Afravex",
  tagline: "Intelligent Digital Operations & Management Ecosystem",
  positioning:
    "Afravex brings together institutional administration, streamlined academic & operational workflows, and intuitive role-based dashboards in one modern web platform built by Charvex Global.",
  description:
    "Designed as a unified digital operating layer, Afravex empowers institutions and growing teams to replace fragmented spreadsheets and manual coordination with structured modules for admissions, records, attendance, communication, and administrative oversight.",
  modules: [
    {
      id: "overview",
      label: "Unified Control",
      title: "Centralized Operations Dashboard",
      description:
        "Monitor enrollment pipelines, daily attendance, pending fee clearances, and institutional notices in one clean real-time workspace.",
      highlights: [
        "Role-based views for administrators, faculty & staff",
        "Structured student and member directory records",
        "Instant overview of key operational indicators",
      ],
    },
    {
      id: "academics",
      label: "Academic Flow",
      title: "Curriculum, Batches & Assessments",
      description:
        "Organize classes, subjects, timetables, and examination schedules with clean structured workflows that reduce administrative friction.",
      highlights: [
        "Batch and classroom scheduling",
        "Structured assessment & grading records",
        "Downloadable reports and institutional updates",
      ],
    },
    {
      id: "attendance",
      label: "Attendance & Alerts",
      title: "Daily Tracking & Communication",
      description:
        "Capture daily attendance rapidly and keep parents or stakeholders informed with timely notifications and transparent logs.",
      highlights: [
        "Fast class-wise and session-wise attendance entry",
        "Historical attendance insights and summaries",
        "Streamlined parent & stakeholder communication",
      ],
    },
    {
      id: "finance",
      label: "Fee & Records",
      title: "Structured Billing & Fee Management",
      description:
        "Track fee structures, installment schedules, receipts, and outstanding balances cleanly without manual ledger guesswork.",
      highlights: [
        "Configurable fee categories and terms",
        "Digital receipt tracking and audit trail",
        "Clear pending vs. collected status visibility",
      ],
    },
  ],
  technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
}

export const projectsData: ProjectItem[] = [
  {
    slug: "afravex",
    name: "Afravex",
    category: "Education & EdTech",
    subCategory: "Flagship Digital Platform",
    description:
      "Charvex Global's flagship management platform uniting institutional workflows, student records, attendance tracking, fee operations, and real-time dashboards inside one cohesive web experience.",
    deliverables: [
      "Unified multi-role web application",
      "Admissions, attendance & academic modules",
      "Fee management & operational reporting",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    featured: true,
    accentColor: "#C87549",
  },
  {
    slug: "hsln",
    name: "HSLN",
    category: "Education & EdTech",
    subCategory: "School Management System",
    description:
      "A comprehensive School Management System and institutional platform engineered to streamline school operations, student administration, academic scheduling, and parent-institution communication.",
    deliverables: [
      "Custom School Management System architecture",
      "Student & faculty administration portal",
      "Academic operations & reporting workflows",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloud DB"],
    featured: true,
    accentColor: "#B96948",
  },
  {
    slug: "blue-moon-school",
    name: "Blue Moon School",
    category: "Education & EdTech",
    subCategory: "Official School Platform",
    description:
      "Official digital presence for Blue Moon School designed around effortless parent discovery — highlighting admissions, academic curriculum, school events, and institutional announcements.",
    deliverables: [
      "Responsive school website & admissions showcase",
      "Academics, events & announcement architecture",
      "Mobile-friendly parent navigation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accentColor: "#C87549",
  },
  {
    slug: "banashree-tutorials",
    name: "Banashree Tutorials",
    category: "Education & EdTech",
    subCategory: "Coaching Institute Portal",
    description:
      "Digital platform for Banashree Tutorials in Bengaluru (Mathikere / Yeshwanthpur), presenting CBSE, ICSE, State Board (Classes 6–10), and PUC (PCMB) coaching programs alongside admissions details.",
    deliverables: [
      "Course & academic stream presentation",
      "Admissions inquiry & parent guidance flow",
      "Responsive performance-tuned web build",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://banashreetutorials.org",
    destinationLabel: "Visit banashreetutorials.org",
    accentColor: "#B96948",
  },
  {
    slug: "parishrama-patashala",
    name: "Parishrama Patashala",
    category: "Education & EdTech",
    subCategory: "Educational Website",
    description:
      "Modern institutional web platform for Parishrama Patashala (Rajajinagar, Bengaluru), structured to communicate academic programs for Classes 1–10, institute values, and admissions information.",
    deliverables: [
      "Clean editorial website & program directory",
      "Student & parent information architecture",
      "Fast static & dynamic Next.js delivery",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://parishramapatashala.org",
    destinationLabel: "Visit parishramapatashala.org",
    accentColor: "#C87549",
  },
  {
    slug: "vikas-centre-for-learning",
    name: "Vikas Centre for Learning",
    category: "Education & EdTech",
    subCategory: "Learning & Training Platform",
    description:
      "Contemporary web experience for Vikas Centre for Learning, communicating leadership development, life skills, and organizational training interventions with clarity and visual credibility.",
    deliverables: [
      "Training program & intervention showcase",
      "Clean responsive layout & inquiry experience",
      "SEO-structured service architecture",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://vikascentreforlearning.com",
    destinationLabel: "Visit vikascentreforlearning.com",
    accentColor: "#B96948",
  },
  {
    slug: "dolphin-tutorials",
    name: "Dolphin Tutorials",
    category: "Education & EdTech",
    subCategory: "Coaching & Admissions Website",
    description:
      "Educational coaching website for Dolphin Tutorials (Bengaluru), engineered to present academic coaching tracks, branch visibility, and streamlined student admission inquiries.",
    deliverables: [
      "Course offerings & batch highlights",
      "Multi-branch informational structure",
      "Direct inquiry & admissions routing",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://dolphintutorials.com",
    destinationLabel: "Visit dolphintutorials.com",
    accentColor: "#C87549",
  },
  {
    slug: "sri-rj-enterprises",
    name: "SRI RJ Enterprises",
    category: "Business & Enterprise",
    subCategory: "Import, Export & Manufacturing",
    description:
      "Corporate digital presence tailored for SRI RJ Enterprises' import, export, and manufacturing operations — built to establish global B2B trust, showcase capabilities, and capture trade inquiries.",
    deliverables: [
      "Corporate B2B web presence",
      "Product & export capability showcase",
      "Structured business inquiry workflow",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accentColor: "#B96948",
  },
  {
    slug: "prime-workforce-solutions",
    name: "Prime Workforce Solutions",
    category: "Business & Enterprise",
    subCategory: "Corporate Staffing Platform",
    description:
      "Modern business website built for Prime Workforce Solutions, structured around corporate staffing services, workforce governance clarity, and employer partnership engagement.",
    deliverables: [
      "Staffing & HR service presentation",
      "Employer & workforce inquiry pathways",
      "Responsive corporate UI architecture",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accentColor: "#C87549",
  },
  {
    slug: "acharya-timbers",
    name: "Acharya Timbers",
    category: "Business & Enterprise",
    subCategory: "Manufacturing & Timber Solutions",
    description:
      "Clean business showcase for Acharya Timbers highlighting timber offerings, manufacturing craftsmanship, and B2B client consultation pathways.",
    deliverables: [
      "Product & timber specification showcase",
      "Modern light editorial corporate layout",
      "Direct B2B consultation & quote inquiries",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accentColor: "#B96948",
  },
]

export const leadershipData: LeadershipMember[] = [
  {
    name: "Theja Suryachar P J",
    role: "Founder & CEO · Designated Partner",
    bio: "Guides the strategic vision, enterprise partnerships, and growth roadmap of Charvex Global LLP — connecting engineering depth with real-world business outcomes.",
    initials: "TS",
    focusAreas: ["Strategy & Vision", "Client Partnerships", "Product Direction"],
  },
  {
    name: "Mohammed Ahazar",
    role: "Co-Founder · Designated Partner",
    bio: "Drives technical architecture, scalable software systems, and engineering execution across web platforms, cloud infrastructure, and institutional solutions.",
    initials: "MA",
    focusAreas: ["System Architecture", "Full-Stack Engineering", "Cloud Delivery"],
  },
  {
    name: "Jeevan K",
    role: "Co-Founder · Designated Partner",
    bio: "Leads operational governance, project execution, and delivery coordination — ensuring every client engagement ships with rigor, transparency, and consistency.",
    initials: "JK",
    focusAreas: ["Operations", "Delivery Governance", "Process Excellence"],
  },
  {
    name: "Deekshith H R",
    role: "Co-Founder · Core Leadership",
    bio: "Shapes product execution, visual craft, and engineering collaboration across Charvex's client portfolio and internal technology initiatives.",
    initials: "DH",
    focusAreas: ["Product Craft", "UI/UX Collaboration", "Technical Execution"],
  },
]

export const testimonialsData: TestimonialItem[] = [
  {
    quote: "Excellent team!",
    name: "Sanjana Hegde",
    context: "Verified Client Review",
  },
  {
    quote: "Fantastic experience! They delivered on time and understood our vision perfectly.",
    name: "Karthik Shetty",
    context: "Verified Client Review",
  },
  {
    quote: "Charvex brings energy and innovation to every project. Highly recommended!",
    name: "Aishwarya Kulkarni",
    context: "Verified Client Review",
  },
  {
    quote: "Their design and tech blend was flawless. We're already seeing great results.",
    name: "Rohan Patil",
    context: "Verified Client Review",
  },
  {
    quote: "The professionalism and dedication are top-notch. Great communication all through.",
    name: "Nandini Iyer",
    context: "Verified Client Review",
  },
  {
    quote: "Reliable, visionary, and passionate team. A pleasure working with them!",
    name: "Suresh Gowda",
    context: "Verified Client Review",
  },
  {
    quote: "Impressed by their ability to merge business logic with cutting-edge tech.",
    name: "Meghana Deshpande",
    context: "Verified Client Review",
  },
  {
    quote: "The Charvex team is smart, agile, and detail-oriented — a rare combination.",
    name: "Vivek Subramanya",
    context: "Verified Client Review",
  },
  {
    quote: "Loved the experience. They made our brand feel fresh and future-ready!",
    name: "Pooja Naik",
    context: "Verified Client Review",
  },
]

export const journeyMilestones: JourneyMilestone[] = [
  {
    date: "May 2, 2025",
    phase: "Foundation",
    title: "Charvex Global Established",
    description:
      "Founded in Bengaluru with a clear conviction: modern businesses and educational institutions deserve software crafted with both engineering discipline and editorial design quality.",
    highlight: "Bengaluru Origins",
  },
  {
    date: "2025",
    phase: "Education & EdTech",
    title: "Institutional & School Platforms Delivered",
    description:
      "Partnered with educational institutions and coaching centers including HSLN, Blue Moon School, Banashree Tutorials, Parishrama Patashala, Vikas Centre for Learning, and Dolphin Tutorials.",
    highlight: "EdTech Portfolio",
    href: "/projects",
    linkLabel: "Explore Portfolio",
  },
  {
    date: "2025",
    phase: "Enterprise & Product",
    title: "Afravex & B2B Corporate Engagements",
    description:
      "Expanded into unified digital platforms with Afravex alongside enterprise and manufacturing solutions for SRI RJ Enterprises, Prime Workforce Solutions, and Acharya Timbers.",
    highlight: "Multi-Sector Scale",
    href: "/projects#afravex",
    linkLabel: "View Afravex",
  },
  {
    date: "2025 — 2026",
    phase: "Talent Ecosystem",
    title: "Internships & Courses Across 19+ Domains",
    description:
      "Launched structured virtual internship cohorts, mentorship tracks, aptitude assessments, and project certifications across 19+ domains in technology, data, design, and management.",
    highlight: "19+ Domains",
    href: "https://courses.charvexglobal.com",
    linkLabel: "Visit Courses Portal",
  },
  {
    date: "March 17, 2026",
    phase: "Official Incorporation",
    title: "Incorporated as Charvex Global LLP",
    description:
      "Officially registered under the Ministry of Corporate Affairs (MCA), Registrar of Companies, Bengaluru with LLPIN ACW-4414 — formalizing our long-term institutional commitment.",
    highlight: "LLPIN ACW-4414",
    href: "https://journey.charvexglobal.com",
    linkLabel: "Visit Journey Portal",
  },
]

export const careerRoles: JobRole[] = [
  {
    id: "data-scientist",
    title: "Data Scientist",
    department: "AI & Data Science",
    type: "Full-Time / Hybrid",
    location: "Bengaluru, India",
    summary:
      "Design predictive models, build clean analytics pipelines, and collaborate directly with engineering teams to turn operational datasets into production AI features.",
    skills: ["Python", "Machine Learning", "SQL", "Statistical Modeling", "Data Pipelines"],
  },
  {
    id: "fullstack-engineer",
    title: "Full-Stack Web Engineer",
    department: "Web & ERP Systems",
    type: "Full-Time / Hybrid",
    location: "Bengaluru, India",
    summary:
      "Architect modern Next.js, React, and TypeScript platforms, scalable API layers, and role-based institutional or enterprise web applications.",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX & Product Designer",
    department: "Design Studio",
    type: "Full-Time / Hybrid",
    location: "Bengaluru, India",
    summary:
      "Craft design systems, editorial layouts, interactive prototypes, and high-clarity user journeys that elevate client brands and software products.",
    skills: ["Figma", "Design Systems", "Typography", "Prototyping", "Motion"],
  },
  {
    id: "devops-automation",
    title: "Automation & Cloud Engineer",
    department: "Automation & DevOps",
    type: "Full-Time / Hybrid",
    location: "Bengaluru, India",
    summary:
      "Build reliable CI/CD workflows, containerized cloud deployments, monitoring setups, and automated internal tooling for high-availability delivery.",
    skills: ["CI/CD", "Docker", "Cloud Hosting", "Automation", "Security"],
  },
]

export const internshipProgram = {
  title: "Charvex Internships & Courses",
  subtitle: "Structured virtual mentorship & real-world execution across 19+ domains",
  description:
    "Charvex Global runs an ecosystem dedicated to preparing emerging engineers, data practitioners, designers, and future leaders through structured virtual internships, weekly mentorship, aptitude assessments, practical project tasks, and verified completion certifications.",
  features: [
    "19+ specialized tracks spanning Tech, AI & Data, Design & Management",
    "Weekly structured mentorship and live technical guidance",
    "Aptitude assessments and hands-on project deliverables",
    "Verified completion certifications aligned with industry expectations",
  ],
  domains: [
    "Web Development",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "UI/UX Design",
    "Cloud & DevOps",
    "Python Programming",
    "Full-Stack Engineering",
    "Business Analytics",
    "Product Management",
    "Digital Marketing",
    "Cybersecurity Fundamentals",
  ],
  portalUrl: "https://courses.charvexglobal.com",
  journeyUrl: "https://journey.charvexglobal.com",
}
