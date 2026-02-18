# LIL - Leak Investigation Laboratories Website PRD

## Problem Statement
Create a modern, responsive informational website for LIL (Leak Investigation Laboratories), a company specializing in leak detection laboratories applied to construction. The site must convey technical credibility, showcase all services, and generate inquiries via a contact form with backend storage.

## Architecture
- **Frontend**: React (with React Router v7), Tailwind CSS, Shadcn UI components, Barlow + Public Sans fonts
- **Backend**: FastAPI (Python), MongoDB (Motor async driver)
- **Design System**: Swiss/Industrial — Deep Navy (#0F172A), Sky Blue (#0EA5E9) accent, White/Slate backgrounds, sharp edges (no rounded corners), uppercase typography

## User Personas
- Building owners & developers
- General contractors
- Architects & consultants
- Manufacturers & fabricators

## Core Requirements (Static)
- All pages fully responsive (mobile-first)
- English language
- Professional blue & grey color scheme
- ASTM/AAMA standards prominently displayed
- Contact form saves to MongoDB via backend

## What's Been Implemented (Feb 2026)

### Pages Built
1. **Home** — Hero ("Building Envelopes That Don't Leak."), Stats (25+ years, 1000+ tests, ASTM, AAMA), Who We Help (4 personas), Services Preview (4 cards), Process Teaser, CTA Banner, Why LIL section
2. **About** — Who We Are, What We Do, Why It Matters, Our Approach
3. **Services Overview** — 7 service cards with standards tags
4. **7 Service Detail Pages** (via /services/:serviceId):
   - Field Testing (ASTM E1105, E783, E1186, AAMA 501.2)
   - Laboratory Testing (ASTM E283, E330, E331, NAFS)
   - Electronic Leak Detection (ASTM D7877)
   - Roof & Waterproofing Testing (ASTM D5957, E907)
   - Masonry & Wall Systems (ASTM C1601, C1715, E2128)
   - Whole Building Airtightness (ASTM E779, E1827)
   - Consulting & Forensic Investigations
5. **Sectors** — 5 sector cards + 4 sample project cards
6. **Resources/Learning** — 4 content explainers + 7 FAQ accordion items
7. **Process** — 5-step process (Discovery → Plan → Execute → Report → Support)
8. **Accreditation & Standards** — Standards grouped by 5 categories + Quality Management + Safety (OSHA/ANSI)
9. **Contact** — Full form (name, company, email, phone, location, building type, service, message, file upload) + contact info sidebar

### Backend Endpoints
- `POST /api/contact` — Saves form submissions to MongoDB (multipart/form-data, optional file upload)
- `GET /api/contact` — Returns all contact submissions
- `GET /api/` — Health check
- `POST /api/status`, `GET /api/status` — Legacy status check endpoints

### Shared Components
- `Navbar.jsx` — Sticky white nav with Services dropdown (7 links), mobile hamburger menu, "Request Testing" CTA
- `Footer.jsx` — Dark navy, 4-column layout (brand, company, services, contact)
- `PageHero.jsx` — Reusable dark navy page header
- `servicesData.js` — Centralized data for all 7 services

## Test Results (Iteration 1)
- Backend: 100% (9/9 tests passed)
- Frontend: 100% (all pages load, form submits, dropdown works, mobile responsive)

## Prioritized Backlog

### P0 (Required before launch)
- Replace placeholder contact info (address, phone) with real LIL details

### P1 (Next Phase)
- Add real company logo/branding asset
- Add real project photos and case studies
- SEO meta tags (og:title, og:description, canonical URLs)
- Add sitemap.xml and robots.txt
- Email notification on contact form submission (SendGrid or similar)

### P2 (Enhancements)
- Admin dashboard to view/manage contact submissions
- Live chat or callback request widget
- Multi-language support (Spanish)
- Blog/News section for industry updates
- Video testimonials or lab tour video
- Google Analytics integration
