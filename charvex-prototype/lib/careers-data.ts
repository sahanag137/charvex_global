export type EmploymentType = "full-time" | "internship"

export type CareerDepartment =
  | "AI & Data Science"
  | "Engineering"
  | "Design"
  | "Embedded & IoT"

export interface CareerPosition {
  id: string
  slug: string
  title: string
  department: CareerDepartment
  employmentType: EmploymentType
  employmentLabel: "Full-Time" | "Internship"
  location: string
  workMode: string
  experience: string
  summary: string
  overview: string
  responsibilities: string[]
  qualifications: string[]
  requiredSkills: string[]
  preferredSkills: string[]
  additionalInfo?: string
  externalPortalUrl?: string
  isOpen: boolean
}

export const careerPositions: CareerPosition[] = [
  {
    id: "CHX-ROLE-DS-001",
    slug: "data-scientist",
    title: "Data Scientist",
    department: "AI & Data Science",
    employmentType: "full-time",
    employmentLabel: "Full-Time",
    location: "Bengaluru",
    workMode: "Bengaluru",
    experience: "Open to qualified applicants",
    summary:
      "Design predictive models, analytics workflows, and applied AI solutions that turn operational data into practical business outcomes.",
    overview:
      "Join the AI & Data Science team at Charvex Global LLP in Bengaluru. You will work alongside engineers and product leads to transform structured datasets into reliable predictive pipelines, analytical dashboards, and applied AI capabilities integrated into client platforms.",
    responsibilities: [
      "Clean, explore, and structure business and institutional datasets for modeling and reporting.",
      "Design, train, evaluate, and iterate on machine learning models using Python-based workflows.",
      "Collaborate with engineering teams to surface model predictions and analytics through APIs and dashboards.",
      "Document methodology, model assumptions, and performance metrics clearly for technical and client stakeholders.",
      "Support continuous improvement of applied AI assistants and data-driven automation workflows.",
    ],
    qualifications: [
      "Degree or equivalent practical foundation in Data Science, Computer Science, Statistics, Mathematics, or a related field.",
      "Strong analytical thinking with the ability to frame practical problems around structured data.",
      "Clear written and verbal communication when explaining analytical findings to cross-functional teams.",
    ],
    requiredSkills: [
      "Python",
      "Data Analysis",
      "Machine Learning",
      "SQL",
      "Statistics",
      "Data Visualization",
    ],
    preferredSkills: [
      "Predictive Modeling",
      "Scikit-learn",
      "Pandas",
      "REST APIs",
      "Cloud Deployment",
    ],
    isOpen: true,
  },
  {
    id: "CHX-INT-WEB-001",
    slug: "web-development-intern",
    title: "Web Development Internship",
    department: "Engineering",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Contribute to responsive websites and modern full-stack web applications built with Next.js, React, TypeScript, and Tailwind CSS.",
    overview:
      "Work hands-on with our web engineering team to build fast, responsive, and accessible web platforms for client organizations and Charvex Global LLP initiatives.",
    responsibilities: [
      "Build reusable frontend components and responsive page layouts using React, Next.js, and TypeScript.",
      "Integrate structured REST APIs and maintain clean form and navigation states.",
      "Follow accessibility, mobile responsiveness, and Core Web Vitals best practices.",
      "Participate in code reviews, testing, and collaborative sprint workflows.",
    ],
    qualifications: [
      "Currently pursuing or recently completed a degree in Computer Science, Information Science, or a related discipline.",
      "Solid understanding of HTML, CSS, JavaScript, and modern responsive design principles.",
    ],
    requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Git"],
    preferredSkills: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
  {
    id: "CHX-INT-ERP-001",
    slug: "erp-systems-intern",
    title: "ERP Systems Internship",
    department: "Engineering",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Assist in building modular school management and enterprise resource planning workflows for institutional clients.",
    overview:
      "Gain practical software engineering exposure designing operational modules—admissions, scheduling, records, and role-based workflows—within structured ERP applications.",
    responsibilities: [
      "Assist in developing and testing CRUD modules, dashboards, and administrative workflows.",
      "Translate real institutional requirements into clean data schemas and user flows.",
      "Support QA verification across role permissions and responsive layouts.",
    ],
    qualifications: [
      "Academic or project background in software engineering, web development, or information systems.",
      "Interest in enterprise workflows and structured database-driven applications.",
    ],
    requiredSkills: ["JavaScript", "TypeScript", "SQL", "Web Fundamentals", "Problem Solving"],
    preferredSkills: ["Next.js", "React", "Relational Databases", "Workflow Design"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
  {
    id: "CHX-INT-ML-001",
    slug: "machine-learning-intern",
    title: "Machine Learning Internship",
    department: "AI & Data Science",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Explore supervised learning, feature engineering, and model evaluation pipelines using real-world structured datasets.",
    overview:
      "Join our mentoring engineers to learn how machine learning experiments progress from raw data preparation to reproducible evaluation and practical application integration.",
    responsibilities: [
      "Perform data preprocessing, exploratory analysis, and feature preparation in Python.",
      "Train and compare baseline classification and regression models.",
      "Document experiment metrics, assumptions, and reproducible notebook workflows.",
    ],
    qualifications: [
      "Pursuing or completed coursework in Computer Science, Data Science, AI, or Mathematics.",
      "Familiarity with Python fundamentals and core probability/statistics concepts.",
    ],
    requiredSkills: ["Python", "Statistics", "Data Preprocessing", "Machine Learning Basics"],
    preferredSkills: ["Scikit-learn", "NumPy", "Pandas", "Jupyter Notebooks"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
  {
    id: "CHX-INT-UIUX-001",
    slug: "ui-ux-design-intern",
    title: "UI/UX Design Internship",
    department: "Design",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Design clear user journeys, wireframes, responsive interfaces, and brand-aligned visual systems alongside developers.",
    overview:
      "Collaborate directly with engineers to craft clean, usable digital experiences for institutional websites, business portals, and internal Charvex platforms.",
    responsibilities: [
      "Create wireframes, responsive layouts, and interactive prototypes for desktop and mobile.",
      "Maintain typography hierarchy, spacing tokens, and accessible colour contrast.",
      "Review implemented interfaces with developers to ensure design fidelity.",
    ],
    qualifications: [
      "Portfolio or academic projects demonstrating UI/UX fundamentals, layout sense, and visual clarity.",
      "Curiosity for accessible, user-centered web and product design.",
    ],
    requiredSkills: ["UI Design", "UX Wireframing", "Prototyping", "Visual Hierarchy"],
    preferredSkills: ["Figma", "Design Systems", "Typography", "Responsive Design"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
  {
    id: "CHX-INT-AI-001",
    slug: "ai-and-data-science-intern",
    title: "AI & Data Science Internship",
    department: "AI & Data Science",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Work on analytics dashboards, data modeling, and applied AI assistant prototypes under guided engineering mentorship.",
    overview:
      "Build practical experience bridging data analytics and applied AI workflows, helping teams extract actionable insights and prototype intelligent support tools.",
    responsibilities: [
      "Analyze structured datasets to uncover trends and prepare clear visual summaries.",
      "Support prototyping of AI-assisted workflows and reporting dashboards.",
      "Validate data quality and document findings cleanly for team reviews.",
    ],
    qualifications: [
      "Academic foundation in Data Science, Computer Science, AI, or quantitative fields.",
      "Strong curiosity for solving practical problems with data and modern AI tooling.",
    ],
    requiredSkills: ["Python", "Data Analytics", "SQL", "Problem Solving"],
    preferredSkills: ["Applied AI", "Data Visualization", "Pandas", "Prompt Engineering"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
  {
    id: "CHX-INT-DEVOPS-001",
    slug: "devops-and-automation-intern",
    title: "DevOps & Automation Internship",
    department: "Engineering",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Learn CI/CD release workflows, build verification, cloud deployments, and practical engineering automation.",
    overview:
      "Assist our engineering team in streamlining build checks, deployment pipelines, and repeatable automation that keep production web applications reliable.",
    responsibilities: [
      "Support automated build, lint, and deployment pipeline setup and testing.",
      "Document environment configuration, deployment steps, and reliability checks.",
      "Identify repetitive manual tasks suitable for scripting or workflow automation.",
    ],
    qualifications: [
      "Familiarity with Git, command-line workflows, and basic web deployment concepts.",
      "Pursuing or completed studies in Computer Science, IT, or related engineering fields.",
    ],
    requiredSkills: ["Git", "Linux / CLI", "CI/CD Concepts", "Automation Basics"],
    preferredSkills: ["GitHub Actions", "Vercel", "Docker", "Scripting"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
  {
    id: "CHX-INT-IOT-001",
    slug: "iot-embedded-intern",
    title: "IOT Internship / Embedded Internship",
    department: "Embedded & IoT",
    employmentType: "internship",
    employmentLabel: "Internship",
    location: "Bengaluru",
    workMode: "Internship Track",
    experience: "Students & Freshers",
    summary:
      "Explore connected device fundamentals, sensor interfacing, and embedded systems integration with software workflows.",
    overview:
      "Hands-on learning track focused on microcontroller basics, sensor telemetry, and bridging hardware prototypes with software dashboards.",
    responsibilities: [
      "Assist in prototyping basic sensor and microcontroller setups.",
      "Document hardware wiring, test readings, and integration steps.",
      "Collaborate with software peers to explore telemetry ingestion workflows.",
    ],
    qualifications: [
      "Background or academic interest in Electronics, Electrical Engineering, Computer Science, or IoT.",
      "Willingness to test, troubleshoot, and document hardware-software experiments carefully.",
    ],
    requiredSkills: ["Embedded Basics", "Sensors & Microcontrollers", "C / Python Basics", "Troubleshooting"],
    preferredSkills: ["IoT Protocols", "Arduino / ESP32", "Serial Communication", "REST APIs"],
    externalPortalUrl: "https://internships.charvexglobal.com/",
    isOpen: true,
  },
]

export function getOpenCareers(): CareerPosition[] {
  return careerPositions.filter((job) => job.isOpen)
}

export function getCareerBySlug(slug: string): CareerPosition | undefined {
  return careerPositions.find((job) => job.slug === slug && job.isOpen)
}

export function getCareerDepartments(): CareerDepartment[] {
  const seen = new Set<CareerDepartment>()
  for (const job of getOpenCareers()) {
    seen.add(job.department)
  }
  return Array.from(seen)
}

export function getRelatedCareers(currentSlug: string, limit = 3): CareerPosition[] {
  const current = getCareerBySlug(currentSlug)
  const others = getOpenCareers().filter((job) => job.slug !== currentSlug)
  if (!current) return others.slice(0, limit)

  const sameDept = others.filter((job) => job.department === current.department)
  const differentDept = others.filter((job) => job.department !== current.department)
  return [...sameDept, ...differentDept].slice(0, limit)
}
