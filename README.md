# Accredian Enterprise Clone

A production-ready, pixel-faithful clone of the Accredian Enterprise landing page. Built with Next.js 14+ (App Router), TypeScript, and Tailwind CSS v4, aimed at showcasing modern React architecture, separation of concerns, and robust responsive design.

---

## 🏗️ Component Structure

The architecture follows a modular, scalable hierarchy separating layout macros from reusable UI atoms.

```text
src/
├── app/                      # Next.js App Router Layer
│   ├── page.tsx              # Macro-assembler: Stacks individual sections
│   ├── layout.tsx            # Global metadata, fonts (Inter), base HTML
│   └── api/leads/route.ts    # Backend Next.js route handler for the lead form
│
├── components/               # Macro / Section Components
│   ├── Navbar.tsx            # Sticky navigation using IntersectionObserver
│   ├── Hero.tsx              # Full-viewport animated entry header
│   ├── TrustedBy.tsx         # Infinite CSS marquee animation section
│   ├── Features.tsx          # Grid layout features with hover-lifts
│   ├── Pricing.tsx           # Monthly/Annual toggling pricing cards
│   ├── Testimonials.tsx      # Auto-cycling client review carousel
│   ├── LeadForm.tsx          # Controlled form with client-side regex validations
│   ├── Footer.tsx            # Multi-column grid containing site links
│   └── AIAgent.tsx           # Floating, interactive framer-motion chatbot
│
├── components/ui/            # UI Primitives / Atoms
│   ├── Button.tsx            # Multi-variant button primitive (primary, white, outline)
│   ├── Card.tsx              # Reusable shadow containment wrapper
│   └── SectionWrapper.tsx    # Standardized section padding and background constraints
│
├── data/
│   └── content.ts            # Centralized Data Store (No hardcoded JSX text)
│
└── types/
    └── index.ts              # Strict TypeScript interfaces
```

## 🧠 Architectural Approach

### 1. Separation of Concerns (Content vs UI)
All textual content, pricing plans, and layout data map directly from `src/data/content.ts`. No hardcoded strings are present inside the `.tsx` trees. This simulates enterprise standards where content is frequently managed by headless CMS systems (Contentful/Sanity) without touching structural UI logic.

### 2. Client Boundary Optimization
The project leverages the power of Next.js Server Components by default. We meticulously enforce the `"use client"` directive **only** where browser window APIs (like `IntersectionObserver` in `Navbar.tsx`), form state management (`LeadForm.tsx`), or complex animations (`AIAgent.tsx`) are actually required. This keeps the initial page load bundle extremely lightweight and highly SEO performant.

### 3. Reusable Tokens via Tailwind v4
We utilized Tailwind v4's modern CSS-first approach, setting global tokens properties (`@theme`) within `globals.css` rather than a standard JS configuration file. We avoided passing conflicting inline styling down to child scopes by leveraging predefined, isolated variants inside primitive components like `<Button />`.

### 4. Interactive UX (AI Agent)
Instead of building a flat brochure site, `framer-motion` was integrated to supply fluid, 60fps micro-interactions. The `AIAgent.tsx` component adds a floating modern interaction layer serving as an animated visual anchor aimed at capturing user engagement.

---

## 🚀 Getting Started Locally

```bash
# Install dependencies
npm install

# Spin up development server
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000) to view the clone.

To preview backend mock functionality, submit the form at the bottom of the page, which POSTs securely to `/api/leads`.
