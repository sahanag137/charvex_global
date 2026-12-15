// ============================================================
// CHARVEX GLOBAL LLP — VERIFIED LIVE SOURCE DATA LAYER
// Extracted directly from https://www.charvexglobal.com/ and
// https://journey.charvexglobal.com/ with strict preservation.
// ============================================================

export interface ServiceItem {
  id: string
  index: string
  title: string
  headline: string
  description: string
  deliverables: string[]
  stack: string[]
  visualKind: "web" | "erp" | "ml" | "design" | "ai" | "devops"
}

export interface ClientProject {
  slug: string
  index: string
  name: string
  category: string
  domain: string
  description: string
  technologies: string[]
  visitUrl: string
  screenshot?: string
  accentTint: string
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
    info: "info@charvexglobal.com",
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
  },
  documents: {
    companyProfilePdf: "https://www.charvexglobal.com/profile.pdf",
    incorporationCertAboutPdf: "https://www.charvexglobal.com/charvex%20llpin.pdf",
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
    journey: { label: "Our Visionary Journey", href: "https://journey.charvexglobal.com" },
  },
  identityPillars: [
    {
      index: "01",
      title: "Who We Are",
      description:
        "Charvex Global LLP is a next-generation technology company focused on building digital ecosystems powered by AI, cloud, and intelligent design.",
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
    subtitle: "Let's discuss how Charvex Global LLP can help you achieve your technology goals.",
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
  },
]

export const aboutPageContent = {
  heading: "About Charvex Global LLP",
  introParagraph:
    "Charvex Global LLP is a forward-thinking IT consulting and technology services company committed to helping businesses achieve digital excellence. We specialize in delivering custom software development, cloud solutions, and strategic technology consulting designed to accelerate growth, enhance efficiency, and empower innovation.",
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
    technologies: ["Next.js", "React", "TypeScript"],
    visitUrl: "https://hsln.vercel.app",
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
    technologies: ["Next.js", "React"],
    visitUrl: "https://blue-moon-school.vercel.app",
    accentTint: "#F1F5F9",
  },
  {
    slug: "banashree-tutorials",
    index: "S-03",
    name: "Banashree Tutorials",
    category: "Education",
    domain: "www.banashreetutorials.org",
    description: "Coaching institute website with courses and admissions.",
    technologies: ["Next.js", "React"],
    visitUrl: "https://www.banashreetutorials.org",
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
    technologies: ["Next.js", "React"],
    visitUrl: "https://www.parishramapatashala.org/",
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
    technologies: ["Next.js", "React", "TypeScript"],
    visitUrl: "https://www.vikascentreforlearning.com",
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
    technologies: ["Next.js", "React"],
    visitUrl: "https://www.dolphintutorials.com/",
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
    technologies: ["Next.js", "React", "TypeScript"],
    visitUrl: "https://srirj.com",
    screenshot: "/projects/sri-rj-enterprises.png",
    accentTint: "#EEF2F7",
  },
  {
    slug: "prime-workforce-solutions",
    index: "S-08",
    name: "Prime Workforce Solutions",
    category: "Business",
    domain: "prie-workforce-solutions-website-nine.vercel.app",
    description: "Corporate staffing solutions website.",
    technologies: ["Next.js", "React"],
    // Preserved verbatim from live charvexglobal.com/projects ("prie" subdomain typo flagged in audit report)
    visitUrl: "https://prie-workforce-solutions-website-nine.vercel.app",
    accentTint: "#F0F4F8",
  },
  {
    slug: "acharya-timbers",
    index: "S-09",
    name: "Acharya Timbers",
    category: "Manufacturing",
    domain: "acharya-timbers.vercel.app",
    description: "Business website for timber products and services.",
    technologies: ["Next.js", "React"],
    visitUrl: "https://acharya-timbers.vercel.app",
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
    // Preserved verbatim from live /careers link (flagged in audit report)
    url: "https://internshi.charvexglobal.com/",
    external: true,
  },
  {
    slug: "charvex-journey",
    index: "P-03",
    name: "Charvex Journey",
    tag: "Official Timeline & Incorporation Chronicle",
    description:
      "Interactive company milestone portal documenting Charvex Global's founding, internship growth, client launches, and MCA incorporation under LLPIN ACW-4414.",
    url: "https://journey.charvexglobal.com/",
    external: true,
    screenshot: "/projects/platform-journey.png",
  },
]

export const testimonialsList: TestimonialItem[] = [
  {
    quote: "Charvex truly exceeded expectations. Their creativity and precision stand unmatched.",
    name: "Anirudh Rao",
  },
  {
    quote: "The process was smooth and results were beyond what we imagined. Excellent team!",
    name: "Sanjana Hegde",
  },
  {
    quote: "Fantastic experience! They delivered on time and understood our vision perfectly.",
    name: "Karthik Shetty",
  },
  {
    quote: "Charvex brings energy and innovation to every project. Highly recommended!",
    name: "Aishwarya Kulkarni",
  },
  {
    quote: "Their design and tech blend was flawless. We're already seeing great results.",
    name: "Rohan Patil",
  },
  {
    quote: "The professionalism and dedication are top-notch. Great communication all through.",
    name: "Nandini Iyer",
  },
  {
    quote: "Reliable, visionary, and passionate team. A pleasure working with them!",
    name: "Suresh Gowda",
  },
  {
    quote: "Impressed by their ability to merge business logic with cutting-edge tech.",
    name: "Meghana Deshpande",
  },
  {
    quote: "The Charvex team is smart, agile, and detail-oriented — a rare combination.",
    name: "Vivek Subramanya",
  },
  {
    quote: "Loved the experience. They made our brand feel fresh and future-ready!",
    name: "Pooja Naik",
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
    linkUrl: "https://journey.charvexglobal.com/llpin.pdf",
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
      "Source Note from Live Policy: Live modal lists security@charvex.com (in addition to info@charvexglobal.com / support@charvexglobal.com) for vulnerability reporting.",
    ],
  },
}
