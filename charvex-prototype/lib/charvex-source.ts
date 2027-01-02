// ============================================================
// CHARVEX GLOBAL LLP — VERIFIED LIVE SOURCE DATA LAYER
// Extracted directly from https://www.charvexglobal.com/ and
// https://journey.charvexglobal.com/ with strict preservation.
// ============================================================

export interface ServiceFaqItem {
  question: string
  answer: string
}

export interface ServiceItem {
  id: string
  index: string
  title: string
  headline: string
  description: string
  deliverables: string[]
  stack: string[]
  visualKind: "web" | "erp" | "ml" | "design" | "ai" | "devops"
  seoTitle: string
  seoDescription: string
  keywords: string[]
  overviewParagraphs: string[]
  useCases: string[]
  faqs: ServiceFaqItem[]
}

export interface ClientProject {
  slug: string
  index: string
  name: string
  category: string
  domain: string
  description: string
  challenge?: string
  solution?: string
  capabilities?: string[]
  technologies: string[]
  visitUrl: string
  screenshot?: string
  logo?: string
  logoAlt?: string
  accentTint: string
}

export function getProjectMonogram(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0 && !["for", "and", "of", "the"].includes(word.toLowerCase()))
  if (words.length === 1) {
    return words[0].slice(0, 4).toUpperCase()
  }
  return words
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
}

export interface PlatformItem {
  slug: string
  index: string
  name: string
  tag: string
  description: string
  url: string
  external: boolean
  screenshot?: string
}

export interface TestimonialItem {
  quote: string
  name: string
  theme?: string
  isSample?: boolean
}

export interface JourneyMilestone {
  id: string
  index: string
  date: string
  title: string
  description: string
  linkUrl?: string
  linkLabel?: string
}

export const brandAssets = {
  logoPath: "/logo.png",
  legalName: "Charvex Global LLP",
  establishedDate: "2 May 2025",
  incorporatedDate: "17 March 2026",
  llpin: "ACW-4414",
  locationShort: "Yeshwanthpur, Bengaluru, Karnataka 560054",
  addressLines: [
    "Charvex Global LLP",
    "2GPX+9H3, 15th A Cross",
    "Near JP Park Backgate, BNS Layout",
    "Mathikere, Yeshwanthpur",
    "Bengaluru, Karnataka 560054",
  ],
  googleMapsUrl:
    "https://www.google.com/maps/place/Charvex+Global+LLP/@13.0359375,77.5489375,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae3d9b15520643:0xdd72b1d6d242173!8m2!3d13.0359375!4d77.5489375!16s%2Fg%2F11n3pm4nxd?entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D",
  emails: {
    info: "office@charvexglobal.com",
    support: "support@charvexglobal.com",
    hr: "hr@charvexglobal.com",
  },
  phones: {
    companyDisplay: "+91 94823 50233",
    companyRaw: "+919482350233",
    ceoDisplay: "+91 63634 85061",
    ceoRaw: "+916363485061",
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/charvex/",
    instagram: "https://instagram.com/thecharvex",
    whatsappCompany:
      "https://wa.me/919482350233?text=Hello%20Charvex%20Team!%20I%27m%20interested%20in%20learning%20more%20about%20your%20services.",
    whatsappDirect:
      "https://wa.me/916363485061?text=Hi%20Charvex%20Team,%20I%20would%20like%20to%20connect.",
    youtube: "https://www.youtube.com/@CharvexGlobal",
  },
  documents: {
    companyProfilePdf: "https://www.charvexglobal.com/profile.pdf",
    incorporationCertAboutPdf: "https://www.charvexglobal.com/charvex%20llpin.pdf",
    incorporationCertPdf: "https://www.charvexglobal.com/charvex%20llpin.pdf",
    incorporationCertJourneyPdf: "https://journey.charvexglobal.com/llpin.pdf",
  },
  externalPortals: {
    helpdesk: "https://bot.charvexglobal.com/",
    internshipsAndCourses: "https://internshi.charvexglobal.com/",
    visionaryJourney: "https://journey.charvexglobal.com/",
  },
} as const

export const homepageContent = {
  heroHeadline: "Transform Your Business with Enterprise Technology.",
  heroSubtitle:
    "Charvex Global delivers cutting-edge IT consulting, AI-powered solutions, and enterprise infrastructure to drive your digital transformation.",
  heroCtas: {
    primary: { label: "Get Started", href: "/contact" },
    secondary: { label: "Explore Services", href: "/services" },
    journey: { label: "Our Visionary Journey", href: "/journey" },
  },
  identityPillars: [
    {
      index: "01",
      title: "Who We Are",
      description:
        "Charvex Global is a next-generation technology company focused on building digital ecosystems powered by AI, cloud, and intelligent design.",
    },
    {
      index: "02",
      title: "Why We Exist",
      description:
        "We exist to help businesses achieve clarity and control through innovative technology solutions that transform challenges into opportunities.",
    },
    {
      index: "03",
      title: "What We Do",
      description:
        "From web engineering to AI & data platforms, we deliver end-to-end solutions that enable enterprises to scale, optimize, and innovate faster.",
    },
  ],
  stats: [
    { value: "25+", label: "Projects Completed" },
    { value: "20+", label: "Team Members" },
    { value: "10+", label: "Innovations Delivered" },
  ],
  finalCta: {
    heading: "Ready to Transform Your Business?",
    subtitle: "Let's discuss how Charvex Global can help you achieve your technology goals.",
    buttonLabel: "Start Your Journey",
    href: "/contact",
  },
}

export const servicesList: ServiceItem[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    headline: "Full-stack web architectures engineered for speed and clarity.",
    description: "Modern, scalable web applications built with cutting-edge technologies.",
    deliverables: [
      "Custom web applications & institutional digital flagships",
      "Responsive cross-device interfaces for desktop, tablet & mobile",
      "Modern frontend architecture & API integration",
      "Production-grade SEO structure & fast page performance",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
    visualKind: "web",
    seoTitle: "Website Development Company in Bangalore | Custom Web Applications",
    seoDescription:
      "Charvex Global is a Bengaluru-based website development and custom software engineering partner delivering responsive Next.js, React, and TypeScript web applications built for performance and SEO.",
    keywords: [
      "Website Development Company in Bangalore",
      "Custom Software Development",
      "Responsive Web Applications",
      "Next.js Web Development",
      "IT Consulting Services",
    ],
    overviewParagraphs: [
      "Based in Bengaluru, Karnataka, Charvex Global designs and builds custom websites and full-stack web applications tailored to educational institutions, corporate enterprises, staffing firms, and growing businesses.",
      "Every web platform we deliver prioritizes mobile-ready responsive layouts, semantic HTML structure, fast Core Web Vitals, and clean backend API integrations so your website works seamlessly across desktop, tablet, and mobile screens.",
    ],
    useCases: [
      "Institutional portals with admissions, curriculum, and notice workflows",
      "Corporate flagships engineered for search visibility and enquiry conversion",
      "Custom TypeScript & Next.js web applications integrated with operational APIs",
    ],
    faqs: [
      {
        question: "What technologies does Charvex Global use for web development?",
        answer:
          "We engineer web applications primarily with Next.js, React, TypeScript, Tailwind CSS, and structured REST APIs deployed on reliable modern cloud infrastructure.",
      },
      {
        question: "Are websites built mobile-responsive and search-engine friendly?",
        answer:
          "Yes. Every build follows responsive design discipline across mobile, tablet, and desktop breakpoints alongside clean heading hierarchy, semantic markup, and fast page performance.",
      },
    ],
  },
  {
    id: "erp-systems",
    index: "02",
    title: "ERP Systems",
    headline: "Unified institutional and enterprise operations under one control plane.",
    description: "Enterprise resource planning solutions for streamlined operations.",
    deliverables: [
      "Complete school management & institutional resource modules",
      "Admissions, academics, scheduling & attendance tracking",
      "Centralized operational records & role-based administration",
      "Workflow consolidation tailored to enterprise teams",
    ],
    stack: ["Next.js", "TypeScript", "Operational Workflows", "Cloud Systems"],
    visualKind: "erp",
    seoTitle: "ERP Software Development | Custom Enterprise & Institutional Systems",
    seoDescription:
      "Streamline admissions, academics, records, and enterprise workflows with custom ERP software development from Charvex Global in Bengaluru.",
    keywords: [
      "ERP Software Development",
      "Custom Software Development",
      "School Management System Software",
      "Enterprise Resource Planning Bengaluru",
    ],
    overviewParagraphs: [
      "Charvex Global builds tailored ERP software systems that replace fragmented spreadsheets and manual coordination with unified operational dashboards.",
      "From complete school management platforms such as HSLN to structured business workflow tools, our ERP architectures organize role-based access, scheduling, admissions, and core records inside an intuitive browser interface.",
    ],
    useCases: [
      "Unified school and coaching institute management platforms",
      "Centralized admissions, scheduling, and academic record administration",
      "Custom business operations portals aligned to internal team hierarchies",
    ],
    faqs: [
      {
        question: "Can Charvex customize ERP software around existing institutional workflows?",
        answer:
          "Yes. Instead of forcing generic off-the-shelf software onto your team, we map admissions, academic, and administrative workflows directly into modular custom software.",
      },
      {
        question: "Do your ERP portals work securely across multiple team roles?",
        answer:
          "Our systems implement role-based administrative boundaries and clean audit-ready operational views tailored to staff, faculty, and leadership teams.",
      },
    ],
  },
  {
    id: "machine-learning",
    index: "03",
    title: "Machine Learning",
    headline: "Data-driven predictive intelligence built into business workflows.",
    description: "Intelligent models that learn from data to predict, optimize, and automate processes.",
    deliverables: [
      "Predictive pattern recognition & classification models",
      "Process optimization driven by structured datasets",
      "Automated decision support integrated with core software",
      "Iterative training, evaluation & model deployment workflows",
    ],
    stack: ["Python", "ML Pipelines", "Predictive Modeling", "Automation"],
    visualKind: "ml",
    seoTitle: "AI and Machine Learning Solutions | Predictive Modeling Services",
    seoDescription:
      "Turn operational datasets into automated predictions and decision support with AI and machine learning solutions from Charvex Global in Bengaluru.",
    keywords: [
      "AI and Machine Learning Solutions",
      "Machine Learning Services Bengaluru",
      "Predictive Modeling Solutions",
      "Data Analytics Services",
    ],
    overviewParagraphs: [
      "Our Machine Learning practice helps organizations move beyond static reporting toward predictive intelligence embedded inside real software products.",
      "Using structured Python pipelines, iterative validation, and practical deployment patterns, we build models that support classification, forecasting, and workflow optimization.",
    ],
    useCases: [
      "Predictive forecasting and structured pattern analysis across historical datasets",
      "Automated classification workflows connected to internal applications",
      "Practical decision-support pipelines built for measurable operational efficiency",
    ],
    faqs: [
      {
        question: "How does Charvex approach practical machine learning implementation?",
        answer:
          "We start with clean dataset structuring and clear operational objectives, followed by iterative Python model training, evaluation, and integration into usable application workflows.",
      },
      {
        question: "Can machine learning outputs be integrated into existing web platforms?",
        answer:
          "Yes. Model predictions and classifications can be surfaced through clean APIs directly inside custom web portals and dashboards.",
      },
    ],
  },
  {
    id: "ui-ux-design-and-branding",
    index: "04",
    title: "UI/UX Design & Branding",
    headline: "Design-led digital systems that clarify complexity and build trust.",
    description: "Design-led innovation that enhances engagement and reflects your brand identity.",
    deliverables: [
      "Brand-aligned visual hierarchy & responsive interface systems",
      "Interactive prototyping & clear information architecture",
      "Conversion-focused web layouts for institutions & businesses",
      "Consistent component tokens & accessible typography",
    ],
    stack: ["Design Systems", "UI Architecture", "Prototyping", "Visual Identity"],
    visualKind: "design",
    seoTitle: "UI/UX Design Services & Logo Branding | Charvex Global",
    seoDescription:
      "Elevate brand trust and user engagement with structured UI/UX design services, brand visual systems, and digital interface prototyping by Charvex Global.",
    keywords: [
      "UI/UX Design Services",
      "Logo Designing and Branding",
      "Design Systems Architecture",
      "Digital Brand Identity Bengaluru",
    ],
    overviewParagraphs: [
      "Strong engineering deserves equally thoughtful design. Our UI/UX Design & Branding discipline unites visual brand consistency, clear information architecture, and accessible typography across every customer touchpoint.",
      "Whether establishing visual clarity for a growing institution or refining brand positioning and interface systems for enterprise software, we design experiences that communicate credibility from the first screen.",
    ],
    useCases: [
      "End-to-end UI/UX interface systems for web applications and responsive portals",
      "Cohesive visual brand guidelines, typography hierarchies, and logo integration",
      "Conversion-oriented website restructuring for improved enquiry clarity",
    ],
    faqs: [
      {
        question: "What is included in UI/UX Design & Branding at Charvex Global?",
        answer:
          "We deliver information architecture, responsive interface design systems, accessible component hierarchies, interactive prototypes, and cohesive visual identity execution aligned to your brand.",
      },
      {
        question: "Do you design interfaces that developers can implement accurately?",
        answer:
          "Yes. Because our design and engineering teams work together closely, every component token, responsive layout, and interaction state translates cleanly into production code.",
      },
    ],
  },
  {
    id: "ai-and-data-science",
    index: "05",
    title: "AI & Data Science",
    headline: "Turn institutional and operational telemetry into decisive action.",
    description: "Intelligent solutions powered by machine learning and advanced analytics.",
    deliverables: [
      "AI-powered assistant & helpdesk integrations",
      "Advanced analytics dashboards & structured reporting",
      "Data modeling for strategic organizational insights",
      "Applied AI integrations aligned to practical business use cases",
    ],
    stack: ["AI Solutions", "Advanced Analytics", "Data Platforms", "Python"],
    visualKind: "ai",
    seoTitle: "Data Analytics Services & AI Solutions | Charvex Global",
    seoDescription:
      "Unlock actionable insights, structured analytics dashboards, and applied AI assistants with Data Analytics and AI services from Charvex Global.",
    keywords: [
      "Data Analytics Services",
      "AI and Machine Learning Solutions",
      "Applied AI Integration",
      "Analytics Dashboards Bengaluru",
    ],
    overviewParagraphs: [
      "Organizations collect growing volumes of operational and customer data yet often lack structured visibility into what matters most. Our AI & Data Science team transforms raw records into dependable analytics dashboards and practical AI assistance.",
      "From intelligent support workflows—demonstrated by platforms like Charvex Helpdesk—to domain-specific data modeling, we build applied solutions focused on real team usability.",
    ],
    useCases: [
      "Executive and operational analytics dashboards for clear decision visibility",
      "AI-powered helpdesk assistants tailored to user support workflows",
      "Structured data modeling and reporting pipelines for growing teams",
    ],
    faqs: [
      {
        question: "What kind of applied AI solutions does Charvex build?",
        answer:
          "We focus on practical AI workflows such as intelligent helpdesk assistants, structured reporting automation, and data modeling tailored to real business needs.",
      },
      {
        question: "Can analytics dashboards be tailored to our organization's metrics?",
        answer:
          "Yes. Every dashboard and data pipeline is modeled around the specific operational KPIs, reporting cadences, and user roles your organization relies on.",
      },
    ],
  },
  {
    id: "automation-and-devops",
    index: "06",
    title: "Automation & DevOps",
    headline: "Reliable pipelines and cloud infrastructure built for continuous velocity.",
    description: "Streamlined development pipelines and automated workflows for faster delivery.",
    deliverables: [
      "Automated build, deployment & cloud release workflows",
      "Infrastructure reliability & production environment setup",
      "Workflow automation eliminating repetitive manual steps",
      "Continuous integration discipline across web & enterprise repos",
    ],
    stack: ["CI/CD Pipelines", "Cloud Infrastructure", "Vercel", "Workflow Automation"],
    visualKind: "devops",
    seoTitle: "IT Consulting Services, Automation & DevOps Engineering | Charvex Global",
    seoDescription:
      "Accelerate software releases and infrastructure reliability with IT consulting, CI/CD automation, and cloud DevOps engineering from Charvex Global.",
    keywords: [
      "IT Consulting Services",
      "Automation and DevOps",
      "CI/CD Pipeline Engineering",
      "Cloud Infrastructure Bengaluru",
    ],
    overviewParagraphs: [
      "Reliable digital products depend on disciplined release engineering behind the scenes. Through IT consulting, cloud architecture setup, and automated CI/CD workflows, we help teams ship updates cleanly and consistently.",
      "From production environment configuration and Vercel release automation to removing repetitive manual operational steps, our Automation & DevOps practices strengthen both stability and delivery speed.",
    ],
    useCases: [
      "Automated CI/CD pipelines for dependable production web and portal releases",
      "Operational workflow automation to reduce repetitive manual intervention",
      "Practical IT consulting on cloud hosting, build reliability, and release readiness",
    ],
    faqs: [
      {
        question: "How does DevOps automation improve software delivery?",
        answer:
          "Automated testing, build checks, and cloud release workflows catch integration issues early and allow teams to deploy reliable updates with predictable velocity.",
      },
      {
        question: "Does Charvex provide IT consulting for teams modernizing existing platforms?",
        answer:
          "Yes. We advise growing organizations on software architecture, deployment pipelines, hosting environments, and maintainable engineering practices.",
      },
    ],
  },
]

export const aboutPageContent = {
  heading: "About Charvex",

  introParagraph:
    "Charvex Global is a forward-thinking IT consulting and technology services company committed to helping businesses achieve digital excellence. We specialize in delivering custom software development, cloud solutions, and strategic technology consulting designed to accelerate growth, enhance efficiency, and empower innovation.",
  // Note: Source sentence on charvexglobal.com/about ends unfinished ("...and delivering"). Preserved verbatim here for fidelity.
  foundingParagraph1:
    "Established on 2 May 2025, Charvex was founded on a shared vision of creating impactful technology solutions and delivering",
  foundingParagraph2:
    "Combining technical expertise, operational excellence, and business leadership, the founding team is dedicated to building a trusted technology partner that empowers organizations to embrace digital transformation and achieve sustainable success.",
  incorporationParagraph1:
    "Charvex Global LLP was officially incorporated on 17 March 2026 under the Ministry of Corporate Affairs, Government of India, with LLP Identification Number ACW-4414. Registered in Bengaluru, Karnataka, the company operates as a legally recognized Limited Liability Partnership.",
  incorporationParagraph2:
    "The incorporation of Charvex marked an important milestone in its journey, transforming a growing venture into a structured organization positioned for scalable growth, strategic partnerships, and lasting impact within the technology and digital services ecosystem.",
  vision: {
    heading: "Our Vision",
    statement:
      "To become a trusted technology partner recognized for delivering world-class digital solutions, building innovative products, and driving meaningful transformation across industries. We aspire to create lasting impact through technology, empower businesses to thrive in a rapidly evolving digital world, and contribute to the development of future technology professionals.",
    points: [
      "Trusted Partner for Digital Transformation",
      "Innovation-Driven Product Development",
      "Excellence in Technology and Consulting Services",
      "Creating Sustainable Value for Businesses",
      "Empowering the Next Generation of Technology Professionals",
    ],
  },
  mission: {
    heading: "Our Mission",
    statement:
      "To deliver innovative technology solutions and build impactful digital products that help businesses achieve sustainable growth, operational excellence, and digital transformation. Through our expertise in consulting, engineering, and innovation, we are committed to creating long-term value for clients while fostering a culture of continuous learning and professional development.",
    points: [
      "Delivering Technology That Creates Business Impact",
      "Building Scalable and Future-Ready Digital Products",
      "Driving Innovation Through Engineering Excellence",
      "Creating Long-Term Value Through Trusted Partnerships",
      "Developing Industry-Ready Technology Talent",
    ],
  },
  globalPresence: {
    heading: "Global Presence, Local Expertise",
    subtitle:
      "With a distributed team and global network of partners, we deliver world-class solutions tailored to your local market needs.",
    pillars: [
      {
        title: "Innovation Hub",
        description: "Cutting-edge technology and forward-thinking solutions",
      },
      {
        title: "Strategic Partnerships",
        description: "Collaborating with industry leaders worldwide",
      },
      {
        title: "24/7 Support",
        description: "Round-the-clock assistance across all time zones",
      },
    ],
  },
}

export const clientProjects: ClientProject[] = [
  {
    slug: "hsln",
    index: "S-01",
    name: "HSLN",
    category: "School Management System",
    domain: "hsln.vercel.app",
    description: "Complete school management platform for educational institutions.",
    challenge:
      "Educational institutions often manage admissions, academic records, and scheduling across disconnected tools and manual spreadsheets.",
    solution:
      "Engineered a unified browser-based school management platform organizing institutional workflows and administrative oversight under one structured interface.",
    capabilities: ["School Management", "Institutional Workflows", "Responsive Portal"],
    technologies: ["Next.js", "React", "TypeScript"],
    visitUrl: "https://hsln.vercel.app",
    logo: "/projects/logos/hsln.png",
    logoAlt: "HSLN Global Smart School official logo",
    screenshot: "/projects/hsln.png",
    accentTint: "#EEF3FB",
  },
  {
    slug: "blue-moon-school",
    index: "S-02",
    name: "Blue Moon School",
    category: "Education",
    domain: "blue-moon-school.vercel.app",
    description: "Official school website with admissions, academics and events.",
    challenge:
      "Parents and prospective students needed a clear, mobile-accessible destination for admissions details, academic structure, and school events.",
    solution:
      "Built the official school web platform with structured navigation across admissions, academics, and campus announcements optimized for everyday mobile and desktop browsing.",
    capabilities: ["Admissions Information", "Academics & Events", "Mobile-Ready Layout"],
    technologies: ["Next.js", "React"],
    visitUrl: "https://blue-moon-school.vercel.app",
    logo: "/projects/logos/blue-moon-school.jpg",
    logoAlt: "Blue Moon Public School official logo",
    accentTint: "#F1F5F9",
  },
  {
    slug: "banashree-tutorials",
    index: "S-03",
    name: "Banashree Tutorials",
    category: "Education",
    domain: "www.banashreetutorials.org",
    description: "Coaching institute website with courses and admissions.",
    challenge:
      "Prospective learners needed straightforward visibility into available coaching programs and enrollment guidance online.",
    solution:
      "Delivered a structured coaching institute website highlighting courses and admissions details inside a clean, fast-loading responsive experience.",
    capabilities: ["Course Showcase", "Admissions Guidance", "Responsive Web Design"],
    technologies: ["Next.js", "React"],
    visitUrl: "https://www.banashreetutorials.org",
    logo: "/projects/logos/banashree-tutorials.png",
    logoAlt: "Banashree Tutorials official logo",
    screenshot: "/projects/banashree-tutorials.png",
    accentTint: "#EDF4F2",
  },
  {
    slug: "parishrama-patashala",
    index: "S-04",
    name: "Parishrama Patashala",
    category: "Education",
    domain: "www.parishramapatashala.org",
    description: "Educational website with course and institute information.",
    challenge:
      "As Charvex Global's first official client partnership, the institute needed a dependable digital presence to share course offerings and institutional details clearly.",
    solution:
      "Designed and launched an accessible educational website organizing institute information and courses into a clear hierarchy across desktop and mobile screens.",
    capabilities: ["Institute Overview", "Course Catalog", "Cross-Device Experience"],
    technologies: ["Next.js", "React"],
    visitUrl: "https://www.parishramapatashala.org/",
    logo: "/projects/logos/parishrama-patashala.jpeg",
    logoAlt: "Parishrama Patashala official logo",
    screenshot: "/projects/parishrama-patashala.png",
    accentTint: "#F3F1F8",
  },
  {
    slug: "vikas-centre-for-learning",
    index: "S-05",
    name: "Vikas Centre for Learning",
    category: "Education",
    domain: "www.vikascentreforlearning.com",
    description: "Modern educational institution website.",
    challenge:
      "The institution wanted to strengthen its online presence and present its academic identity through a modern, reliable web platform.",
    solution:
      "Built a modern Next.js and TypeScript web platform focused on visual clarity, responsive layouts, and maintainable frontend structure.",
    capabilities: ["Modern Digital Presence", "Responsive Interface", "Structured Frontend"],
    technologies: ["Next.js", "React", "TypeScript"],
    visitUrl: "https://www.vikascentreforlearning.com",
    logo: "/projects/logos/vikas-centre-for-learning.png",
    logoAlt: "Vikas Centre for Learning official logo",
    screenshot: "/projects/vikas-centre.png",
    accentTint: "#EFF6F8",
  },
  {
    slug: "dolphin-tutorials",
    index: "S-06",
    name: "Dolphin Tutorials",
    category: "Education",
    domain: "www.dolphintutorials.com",
    description: "Tutorial website with admissions and course details.",
    challenge:
      "Students and parents required a reliable online resource to explore tutorial courses and understand admissions steps without friction.",
    solution:
      "Delivered a structured educational website presenting admissions workflows and course offerings with clean readability on mobile, tablet, and desktop.",
    capabilities: ["Admissions Overview", "Course Details", "Fast Responsive Pages"],
    technologies: ["Next.js", "React"],
    visitUrl: "https://www.dolphintutorials.com/",
    logo: "/projects/logos/dolphin-tutorials.jpeg",
    logoAlt: "Dolphin Tutorials official logo",
    screenshot: "/projects/dolphin-tutorials.png",
    accentTint: "#F4F2EE",
  },
  {
    slug: "sri-rj-enterprises",
    index: "S-07",
    name: "SRI RJ ENTERPRISES",
    category: "Corporate",
    domain: "srirj.com",
    description: "Corporate website for import, export and manufacturing business.",
    challenge:
      "An import, export, and manufacturing business needed a credible corporate website communicating its offerings clearly to prospective business partners.",
    solution:
      "Developed a responsive TypeScript corporate website structured for clear capability discovery, brand credibility, and straightforward business inquiries.",
    capabilities: ["Corporate Identity", "Import/Export Positioning", "Manufacturing Overview"],
    technologies: ["Next.js", "React", "TypeScript"],
    visitUrl: "https://srirj.com",
    logo: "/projects/logos/sri-rj-enterprises.png",
    logoAlt: "SRI RJ Enterprises LLP official logo",
    screenshot: "/projects/sri-rj-enterprises.png",
    accentTint: "#EEF2F7",
  },
  {
    slug: "prime-workforce-solutions",
    index: "S-08",
    name: "Prime Workforce Solutions",
    category: "Business",
    domain: "prime-workforce-solutions-website-nine.vercel.app",
    description: "Corporate staffing solutions website.",
    challenge:
      "Corporate staffing providers need a clear, professional web presence that communicates workforce offerings to employers and candidates effectively.",
    solution:
      "Engineered a clean, responsive staffing solutions website highlighting core business services with streamlined browsing across screen sizes.",
    capabilities: ["Staffing Services Showcase", "Business Inquiry Readiness", "Responsive UI"],
    technologies: ["Next.js", "React"],
    // Note: Live charvexglobal.com/projects had a typo ("prie-..."); corrected to reachable deployment URL.
    visitUrl: "https://prime-workforce-solutions-website-nine.vercel.app",
    logo: "/projects/logos/prime-workforce-solutions.png",
    logoAlt: "Prime Workforce official logo",
    screenshot: "/projects/prime-workforce-solutions.png",
    accentTint: "#F0F4F8",
  },
  {
    slug: "acharya-timbers",
    index: "S-09",
    name: "Acharya Timbers",
    category: "Manufacturing",
    domain: "acharya-timbers.vercel.app",
    description: "Business website for timber products and services.",
    challenge:
      "The business needed an approachable digital storefront to present timber products and services clearly to customers exploring options online.",
    solution:
      "Created a responsive business website structured around product and service clarity so visitors can browse offerings cleanly on any device.",
    capabilities: ["Product & Service Presentation", "Clean Brand Layout", "Mobile Accessibility"],
    technologies: ["Next.js", "React"],
    visitUrl: "https://acharya-timbers.vercel.app",
    logo: "/projects/logos/acharya-timbers.jpg",
    logoAlt: "Acharya Timbers & Furnitures website logo asset",
    screenshot: "/projects/acharya-timbers.png",
    accentTint: "#F4F1EC",
  },
]

export const charvexPlatforms: PlatformItem[] = [
  {
    slug: "charvex-helpdesk",
    index: "P-01",
    name: "Charvex Helpdesk",
    tag: "Support & Intelligent Bot Platform",
    description:
      "Dedicated automated helpdesk and support assistant platform accessible directly from the Charvex digital ecosystem.",
    url: "https://bot.charvexglobal.com/",
    external: true,
    screenshot: "/projects/platform-helpdesk.png",
  },
  {
  slug: "charvex-internship-courses",
  index: "P-02",
  name: "Charvex Internship & Courses",
  tag: "Talent & Practical Learning Portal",
  description:
    "Structured internship and learning platform supporting emerging professionals across software development, data science, AI, design, and DevOps tracks.",
  url: "https://internships.charvexglobal.com/",
  external: true,
  screenshot: "/projects/platform-internship.png",
},
  {
    slug: "charvex-journey",
    index: "P-03",
    name: "Charvex Journey",
    tag: "Animated Timeline & Incorporation Chronicle",
    description:
      "Interactive company milestone experience documenting Charvex Global's founding, internship growth, client launches, and MCA incorporation under LLPIN ACW-4414.",
    url: "/journey",
    external: false,
    screenshot: "/projects/platform-journey.png",
  },
]

// Illustrative sample feedback for demonstration only — not verified client endorsements.
export const testimonialsList: TestimonialItem[] = [
  {
    quote: "From initial discovery to final deployment, the website development team delivered a clean, fast, and dependable platform aligned with our goals.",
    name: "Anirudh Rao",
    theme: "Website Development",
    isSample: true,
  },
  {
    quote: "Their software engineering approach made complex workflows feel straightforward, with thoughtful architecture and steady communication throughout.",
    name: "Sanjana Hegde",
    theme: "Software Development",
    isSample: true,
  },
  {
    quote: "Clear IT consulting guidance helped us prioritize the right technology upgrades and move forward with confidence.",
    name: "Karthik Shetty",
    theme: "IT Consulting",
    isSample: true,
  },
  {
    quote: "Every milestone was handled with structure and transparency. On-time project delivery made planning our launch much easier.",
    name: "Nikhil Shetty",
    theme: "Project Delivery",
    isSample: true,
  },
  {
    quote: "Their digital solutions streamlined our internal coordination and gave our team a much more modern online presence.",
    name: "Kavya Bhat",
    theme: "Digital Solutions",
    isSample: true,
  },
  {
    quote: "Collaborating with the team felt effortless. Feedback was welcomed quickly and translated into practical improvements.",
    name: "Rohan Acharya",
    theme: "Professional Collaboration",
    isSample: true,
  },
  {
    quote: "We valued the long-term partnership mindset—focusing on sustainable solutions rather than quick temporary fixes.",
    name: "Pooja Hegde",
    theme: "Business Partnerships",
    isSample: true,
  },
  {
    quote: "Whenever we needed post-launch assistance or technical clarification, their customer support responded promptly and clearly.",
    name: "Aditya Kamath",
    theme: "Customer Support",
    isSample: true,
  },
  {
    quote: "Combining strong design clarity with dependable web development helped us present our offerings more effectively across devices.",
    name: "Shruthi Rai",
    theme: "Web & Digital Solutions",
    isSample: true,
  },
  {
    quote: "A reliable technology partner with practical IT consulting instincts, disciplined execution, and consistent follow-through.",
    name: "Rakshith Shetty",
    theme: "Consulting & Delivery",
    isSample: true,
  },
]

export const careersContent = {
  heading: "Join Our Team",
  subtitle:
    "Be part of a dynamic team of innovators and problem-solvers shaping the future of technology.",
  cultureIntro:
    "We believe in creating an environment where talented individuals can thrive and make an impact.",
  culturePillars: [
    {
      index: "01",
      title: "Innovation",
      description: "We encourage creative thinking and bold ideas that drive progress.",
    },
    {
      index: "02",
      title: "Collaboration",
      description: "Together we achieve more through teamwork and shared expertise.",
    },
    {
      index: "03",
      title: "Growth",
      description: "Continuous learning and professional development opportunities.",
    },
    {
      index: "04",
      title: "Excellence",
      description: "We're committed to delivering the highest quality in everything we do.",
    },
  ],
  jobOpenings: [
    {
      id: "data-scientist",
      title: "Data Scientist",
      department: "AI & Data Science",
      location: "Bengaluru, Karnataka",
      mode: "Job Opening",
    },
  ],
  internshipTracks: [
    "Web Development Internship",
    "ERP Systems Internship",
    "Machine Learning Internship",
    "UI/UX Design Internship",
    "AI & Data Science Internship",
    "DevOps & Automation Internship",
    "IOT Internship / Embedded Internship",
  ],
}

// Preserved verbatim from https://journey.charvexglobal.com/ (including exact dates, order, and copy)
export const visionaryJourneyMilestones: JourneyMilestone[] = [
  {
    id: "founded-may-2025",
    index: "01",
    date: "May 2025",
    title: "Charvex Global Founded",
    description:
      "Charvex Global was officially launched with a bold vision to redefine IT consulting and deliver enterprise-grade technology solutions.",
  },
  {
    id: "interns-july-2025",
    index: "02",
    date: "July 2025",
    title: "50+ Interns Joined",
    description:
      "Over 100 passionate interns joined Charvex Global, forming a strong foundation of innovation, learning, and collaboration.",
  },
  {
    id: "parishrama-nov-2025",
    index: "03",
    date: "November 2025",
    title: "First Client – Parishrama Patashala",
    description:
      "We secured our first official client partnership with Parishrama Patashala, marking the beginning of our service journey.",
    linkUrl: "https://www.parishramapatashala.org/",
    linkLabel: "Visit Website",
  },
  {
    id: "dolphin-nov-2025",
    index: "04",
    date: "November 2025",
    title: "Second Client – Dolphin Tutorials",
    description:
      "Expanded our client portfolio by partnering with Dolphin Tutorials for digital and technology solutions.",
    linkUrl: "https://www.dolphintutorials.com/",
    linkLabel: "Visit Website",
  },
  {
    id: "interns-dec-2025",
    index: "05",
    date: "December 2025",
    title: "100+ Interns Joined",
    description:
      "Over 50 passionate interns joined Charvex Global, forming a strong foundation of innovation, learning, and collaboration.",
  },
  {
    id: "vikas-jan-2026",
    index: "06",
    date: "January 2026",
    title: "Vikas Centre for Learning",
    description:
      "Partnered with Vikas Centre for Learning to strengthen their digital presence and infrastructure.",
    linkUrl: "https://www.vikascentreforlearning.com/",
    linkLabel: "Visit Website",
  },
  {
    id: "banashree-feb-2026",
    index: "07",
    date: "February 2026",
    title: "Banashree Tutorials",
    description:
      "Successfully onboarded Banashree Tutorials as a valued client, expanding our impact in the education sector.",
    linkUrl: "https://www.banashreetutorials.org/",
    linkLabel: "Visit Website",
  },
  {
    id: "aqualifepure-mar-2026",
    index: "08",
    date: "March 2026",
    title: "AquaLifePure",
    description:
      "Successfully onboarded AquaLifePure as a valued client, expanding our impact in the Product Development sector.",
    linkUrl: "https://www.aqualifepure.com/",
    linkLabel: "Visit Website",
  },
  {
    id: "interns-mar-2026",
    index: "09",
    date: "March 2026",
    title: "50+ Interns Added",
    description:
      "Expanded our team further by welcoming 50 additional interns, accelerating growth and operational capacity.",
  },
  {
    id: "deep-hybrid-apr-2026",
    index: "10",
    date: "April 2026",
    title: "Deep Hybrid Learning Centre",
    description:
      "Successfully onboarded Deep Hybrid Learning Centre as a valued client, expanding our impact in the education sector.",
    linkUrl: "https://www.deephybridlearningcentre.com/",
    linkLabel: "Visit Website",
  },
  {
    id: "llp-incorporated",
    index: "11",
    date: "17th March 2026",
    title: "Charvex Global LLP Incorporated",
    description:
      "Charvex Global LLP was officially incorporated with a bold vision to redefine IT consulting and deliver enterprise-grade technology solutions.",
    linkUrl: "https://www.charvexglobal.com/charvex%20llpin.pdf",
    linkLabel: "Incorporation Certificate",
  },
]

export const servicesPageCopy = {
  heading: "Our Services",
  paragraphs: [
    "Charvex Global offers innovative, end-to-end technology solutions crafted to accelerate digital transformation. With precision engineering, cloud integration, and user-centric design, we turn business challenges into sustainable growth.",
    "Our team of seasoned professionals combines deep industry expertise with cutting-edge technologies to deliver solutions that drive measurable value and competitive advantage for your enterprise.",
  ],
}

export const legalPolicies = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "Charvex Global LLP respects your privacy and handles personal data in accordance with the Information Technology Act, 2000 and applicable GDPR data protection principles.",
      "We collect contact and inquiry details submitted voluntarily through our forms solely to respond to service, career, or internship requests, maintain client communication, and improve website reliability.",
      "For privacy requests or data questions, write to support@charvexglobal.com.",
    ],
  },
  terms: {
    title: "Terms of Service",
    body: [
      "Welcome to Charvex Global LLP. By accessing charvexglobal.com or interacting with our digital platforms, you agree to these Terms of Service.",
      "Source Note from Live Policy: While governed under Charvex Global LLP (Bengaluru, India jurisdiction), certain paragraphs in the live website modal reference the legacy brand 'Charvex Solutions' — flagged in the prototype audit for legal copy alignment.",
      "All website code, trademarks, and original client deliverables remain protected under applicable intellectual property laws.",
    ],
  },
  cookies: {
    title: "Cookie Policy",
    body: [
      "Essential and functional browser storage is used to ensure smooth page rendering, navigation preferences, and form state reliability.",
      "You may manage or disable non-essential cookies directly from your browser preferences at any time.",
    ],
  },
  security: {
    title: "Security",
    body: [
      "Charvex Global LLP follows industry-aligned safeguards including TLS transport encryption, AES-256 storage protection standards, access controls, and periodic security reviews aligned with ISO/IEC 27001 practices.",
      "Source Note from Live Policy: Live modal lists security@charvex.com (in addition to office@charvexglobal.com / support@charvexglobal.com) for vulnerability reporting.",
    ],
  },
}