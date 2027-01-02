# Charvex Global LLP — Live Source Audit & Redesign Prototype Notes

Inspected live website (`https://www.charvexglobal.com/`) and journey timeline (`https://journey.charvexglobal.com/`) before constructing the prototype in `charvex-prototype/`.

---

## 1. Preserved Official Brand & Assets

- **Official Logo (`public/logo.png`)**: Downloaded verbatim (`418×438` transparent PNG) — cyan-to-cobalt gradient arc enclosing a hollow hexagon with two network node arms. Rendered cleanly with original aspect ratio preserved and zero distortion/recoloring.
- **Official Legal Entity**: `Charvex Global LLP` · MCA LLPIN `ACW-4414` · Bengaluru, Karnataka, India.
- **Preserved PDFs & External Portals**:
  - Company Profile: `https://www.charvexglobal.com/profile.pdf`
  - Incorporation Certificate (Main): `https://www.charvexglobal.com/charvex%20llpin.pdf`
  - Incorporation Certificate (Journey): `https://journey.charvexglobal.com/llpin.pdf`
  - Visionary Journey: `https://journey.charvexglobal.com/`
  - Charvex Helpdesk: `https://bot.charvexglobal.com/`
  - Internships & Courses: `https://internshi.charvexglobal.com/` (exact live href preserved; flagged below)
- **Preserved Live Project Screenshots (`public/projects/`)**:
  Captured genuine above-the-fold screenshots for 9 live URLs (`hsln`, `banashree-tutorials`, `parishrama-patashala`, `vikas-centre`, `dolphin-tutorials`, `sri-rj-enterprises`, `acharya-timbers`, `platform-helpdesk`, `platform-journey`). `blue-moon-school.vercel.app` timed out during capture (`domcontentloaded` > 15s) and `prie-workforce-solutions-website-nine.vercel.app` returned `404 DEPLOYMENT_NOT_FOUND` (due to the `prie` URL typo noted below); both render structured browser preview frames with verified copy and preserved URLs.

---

## 2. Factual Inconsistencies Observed in Source Content (Preserved Verbatim & Flagged for Review)

Per brief Section 13 (*"Do not silently correct inconsistencies in existing statistics or timeline descriptions. Preserve the source content and flag any suspected factual inconsistencies for review"*), all source strings and links were preserved verbatim inside `lib/charvex-source.ts` and are flagged below for Charvex team sign-off:

1. **Incomplete Sentence on `/about`**:
   - Source text reads: *"Established on 2 May 2025, Charvex was founded on a shared vision of creating impactful technology solutions and delivering"* (terminates mid-phrase without completion or period).
2. **Project Count Discrepancy on `/projects` vs Homepage**:
   - `/projects` H1 reads *"Our Top 10 Projects"*, while **9** client project cards appear below it (`HSLN`, `Blue Moon School`, `Banashree Tutorials`, `Parishrama Patashala`, `Vikas Centre for Learning`, `Dolphin Tutorials`, `SRI RJ ENTERPRISES`, `Prime Workforce Solutions`, `Acharya Timbers`), whereas homepage statistics read *"25+ Projects Completed"*.
3. **Subdomain & Client URL Typos**:
   - **Internships & Courses** link on `/careers` points to `https://internshi.charvexglobal.com/` (missing trailing `p` in `internshi`).
   - **Prime Workforce Solutions** Visit Website link points to `https://prie-workforce-solutions-website-nine.vercel.app` (`prie` instead of `prime`).
4. **Empty Service Container on Live `/services`**:
   - Live `/services` currently renders its intro paragraphs followed by an empty `<div class="max-w-6xl mx-auto"></div>` container, while the 6 service cards only rendered on `/`. The prototype restores and elevates all 6 services on `/services` using their verbatim descriptions.
5. **Visionary Journey Timeline Inconsistencies (`https://journey.charvexglobal.com/`)**:
   - **Swapped Intern Figures**: July 2025 is titled *"50+ Interns Joined"* with description *"Over 100 passionate interns joined..."*, while December 2025 is titled *"100+ Interns Joined"* with description *"Over 50 passionate interns joined..."*.
   - **Chronological Ordering & Date Format**: *"17th March 2026 — Charvex Global LLP Incorporated"* appears after *"April 2026 — Deep Hybrid Learning Centre"* and is the only entry using day-month-year (`17th March 2026`) instead of `Month YYYY`.
   - **Intern Total vs Team Count**: Timeline entries describe `100+`, `50+`, and `50` additional interns (`200+` cumulative mentions), whereas homepage displays *"20+ Team Members"*.
   - **Portfolio Alignment**: `AquaLifePure` and `Deep Hybrid Learning Centre` appear on `journey.charvexglobal.com` without entries on `/projects`, whereas `/projects` lists `HSLN`, `Blue Moon School`, `SRI RJ ENTERPRISES`, `Prime Workforce Solutions`, and `Acharya Timbers` which do not appear on `journey.charvexglobal.com`.
   - **Duplicate Document Path**: `/about` links `/charvex%20llpin.pdf` while `journey.charvexglobal.com` links/embeds `/llpin.pdf`.
6. **Legal Modal Naming & Typo Variations (`charvexglobal.com` footer modals)**:
   - **Terms of Service** references legacy brand *"Charvex Solutions"* in multiple clauses and contains `"Charvex Globalprovides"` without spacing.
   - **Cookie Policy** opens with *"Charvex Solutions uses cookies..."*.
   - **Security Modal** lists `security@charvex.com` (domain without `global`).
7. **Contact Phone / Email Variations Across Pages**:
   - Footer displays `office@charvexglobal.com`, `support@charvexglobal.com`, `+91 94823 50233`; `/contact` displays `office@charvexglobal.com`, `hr@charvexglobal.com`, `CEO: +91 63634 85061`, `Company: +91 94823 50233`; floating WhatsApp button points to `+91 63634 85061`.
