# Fajla Rabby — Portfolio Website

## Design Reference
- Clone of nevo.is-a.dev style — pure black, minimal, copper accent, starfield particles
- Dark mode only, no light mode toggle

## Stack
- Framework: Next.js 14 (App Router, TypeScript)
- Styling: Tailwind CSS
- Animations: Framer Motion
- Smooth Scroll: Lenis
- Icons: Lucide React
- Fonts: Josefin Sans (body) + Anton (headings/display) + JetBrains Mono (code) via Google Fonts
- Deployment: Vercel

## Commands
- Dev: `npm run dev` (localhost:3000)
- Build: `npm run build`
- Lint: `npm run lint`

## Architecture
- Pages: `/src/app/`
- Components: `/src/components/`
- Data: `/src/data/portfolio.json` (all content lives here)
- Assets: `/public/`

## Design System
- Background: pure black (#000000)
- Accent: copper/terracotta (#c0582e)
- Text: white with opacity variants (white/80, white/50, white/30)
- Fonts: Anton for large titles, Josefin Sans for body, JetBrains Mono for code blocks
- No glass-morphism — pure black minimal aesthetic
- Custom cursor: white circle with mix-blend-difference
- Starfield particles on canvas background
- Progress bar at top
- Hamburger menu → copper side panel

## Content
- ALL text content comes from `/src/data/portfolio.json`
- Components read from the JSON — never hardcode personal info in components

## Code Style
- TypeScript strict mode
- Functional components only
- 2-space indentation
- ES modules (import/export)

## Specification
- Full spec in `/SPEC.md`
