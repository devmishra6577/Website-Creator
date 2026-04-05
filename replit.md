# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Dental Care Centre (`artifacts/dental-care`)
- **Type**: React + Vite (react-vite)
- **Preview Path**: `/`
- **Description**: Full dental clinic website for "Dental Care Centre" in Rudrapur, Uttarakhand
- **Features**:
  - Sticky Navbar with mobile hamburger menu
  - Hero section with AI-generated clinic image, CTA buttons (Book Appointment + Call Now)
  - About Us section with dentist/patient image
  - Services section (6 services: Teeth Cleaning, Root Canal, Implants, Braces, Whitening, General)
  - Why Choose Us (5 features)
  - Appointment booking form (react-hook-form + zod validation)
  - Testimonials (4 patient reviews)
  - Contact section with Google Maps embed, address, phone, working hours
  - Footer with quick links, social icons, copyright
  - Floating WhatsApp chat button (wa.me/918272070801)
  - Framer Motion animations
  - SEO optimized for "dentist Rudrapur" keywords
- **Key files**:
  - `src/App.tsx` — router setup
  - `src/pages/Home.tsx` — main page assembly
  - `src/components/` — Navbar, Hero, About, Services, WhyChooseUs, Appointment, Testimonials, Contact, Footer, WhatsAppButton
  - `src/index.css` — medical-themed color palette (sky blue + green)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
