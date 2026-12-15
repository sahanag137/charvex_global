# Charvex Global LLP – Website Redesign

A modern, responsive corporate website redesign for **Charvex Global LLP**, built to establish a strong digital presence through clean design, interactive components, smooth animations, and an engaging user experience.

## About the Project

The Charvex Global website is designed to present the company's identity, services, projects, platforms, achievements, and career opportunities through a modern web interface.

The website focuses on visual consistency, accessibility, responsiveness, and intuitive navigation while retaining the company's existing information and branding.

## Key Features

- Modern and responsive homepage.
- Company profile and About Us section.
- Six service domains with dedicated presentations.
- Interactive projects and platforms showcase.
- Visionary Journey with company milestones.
- Careers and internship opportunities.
- Interactive career application form.
- Contact and enquiry form with API integration.
- Animated page transitions and UI interactions.
- Responsive navigation and footer.
- Legal information modals.
- Website project previews using actual screenshots.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Web application framework |
| React | UI development |
| TypeScript | Type-safe programming |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | Animations and transitions |
| CSS | Custom styling |
| Node.js | JavaScript runtime |
| npm | Package management |

## Project Structure

```text
charvex-prototype/
│
├── app/
│   ├── about/
│   ├── services/
│   ├── projects/
│   ├── journey/
│   ├── careers/
│   ├── contact/
│   ├── api/
│   │   └── contact/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── hero-stage.tsx
│   ├── home-sections.tsx
│   ├── services-showcase.tsx
│   ├── projects-portfolio.tsx
│   ├── journey-showcase.tsx
│   ├── careers-showcase.tsx
│   └── contact-showcase.tsx
│
├── lib/
│   └── charvex-source.ts
│
├── public/
│   ├── projects/
│   └── logo.png
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following software:

- Node.js (LTS recommended)
- npm
- Visual Studio Code (recommended)

Verify the installations:

```bash
node -v
npm -v
```

### Step 1: Open the Project

Open Command Prompt and navigate to the project directory:

```cmd
cd /d "C:\Users\admin\Downloads\charvex-solutions copy\charvex-prototype"
```

### Step 2: Install Dependencies

Install the required packages:

```bash
npm install
```

### Step 3: Run the Development Server

Start the local development server:

```bash
npm run dev
```

### Step 4: Open the Website

Open your browser and visit:

http://localhost:3000

The website will automatically refresh when changes are made to the source code.

## Production Build

To create an optimized production build:

```bash
npm run build
```

After the build completes successfully, start the production server:

```bash
npm start
```

Visit:

http://localhost:3000

## Available Commands

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm start` | Starts the production server |

## Website Routes

| Page | URL |
|---|---|
| Home | `/` |
| About | `/about` |
| Services | `/services` |
| Projects | `/projects` |
| Visionary Journey | `/journey` |
| Careers | `/careers` |
| Contact | `/contact` |

## Development Guidelines

- Keep reusable components inside the `components` directory.
- Maintain company content and project information inside the `lib` directory.
- Store static images and assets inside the `public` directory.
- Follow consistent TypeScript coding practices.
- Maintain responsive layouts across desktop, tablet, and mobile devices.
- Test all navigation links, forms, and interactive components.
- Run a production build before deployment.

## Deployment

The project can be deployed using platforms that support Next.js applications, such as Vercel.

Before deployment:

1. Verify all website routes.
2. Test contact form functionality.
3. Configure any required environment variables.
4. Run `npm run build`.
5. Deploy the application.

## License and Ownership

This website is developed for Charvex Global LLP. Company branding, logos, images, and proprietary information remain the property of their respective owners.

---

**Developed for Charvex Global LLP.**