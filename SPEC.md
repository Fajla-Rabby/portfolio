# Portfolio Website Specification — Fajla Rabby

## Overview
A minimal, dark portfolio website inspired by nevo.is-a.dev for Fajla Rabby — Backend Developer. Pure black background, copper accent, starfield particles, custom cursor, smooth animations.

## Design Reference
- **Primary inspiration**: nevo.is-a.dev (exact clone of visual style)
- **Style**: Minimal, dark, cinematic
- **Mood**: Professional yet personality-driven

## Color Palette
- **Background**: Pure black (#000000)
- **Accent**: Copper/terracotta (#c0582e)
- **Accent hover**: Lighter copper (#d4734a)
- **Text primary**: White (#ffffff)
- **Text secondary**: White at 80% opacity
- **Text muted**: White at 50% opacity
- **Text dim**: White at 30% opacity
- **Borders**: White at 10% opacity
- **NO gradients, NO glass-morphism** — pure black minimal

## Typography
- **Display/Headings**: Anton (Google Fonts) — ultra-bold, uppercase
- **Body**: Josefin Sans (Google Fonts) — elegant, light weight
- **Code blocks**: JetBrains Mono — for `<span>` styled sections

## Visual Effects
1. **Starfield**: Canvas-based floating white dots, slow upward drift, twinkling opacity
2. **Custom cursor**: Large white filled circle (~40px) with small black dot center, smooth lerp follow, expands on interactive elements, mix-blend-difference
3. **Progress bar**: Thin copper gradient line fixed at top, tracks scroll position
4. **Scroll-reveal text**: Large quote text that reveals word-by-word (opacity 0.12 → 0.85) on scroll
5. **Lenis smooth scroll**: Butter-smooth scrolling (lerp: 0.15, duration: 1.2)
6. **Section fade-in**: Framer Motion scroll-triggered animations
7. **Default cursor hidden** on desktop (pointer: fine)

## Navigation
- **Hamburger**: Two thin white lines, fixed top-right
- **Side panel**: Slides in from right, copper (#c0582e) background
  - SOCIAL column: GitHub, LinkedIn, Resume
  - MENU column: Colored dots + labels (Home, About Me, Experience, Projects, Blog, Contact)
  - GET IN TOUCH: Email at bottom
  - Close button: X icon top-right

## Sections

### 1. Hero (Full viewport)
- Left-aligned within max-w-[1600px] container
- Large title in Anton font: "BACKEND" (copper) + "DEVELOPER" (white), stacked
- Size: clamp(4rem, 12vw, 10rem)
- Bio paragraph with randomly bolded words (using `<strong>`)
- CTA button: "MY PROJECTS" — copper bg, rounded-lg, uppercase, tracking-wide
- No avatar in hero

### 2. Code Block (`<span>` section)
- Right-aligned
- `<span>` and `</span>` tags in copper, JetBrains Mono
- Body text in mono, white/70 opacity
- Content: backend skills description

### 3. Scroll Reveal Text
- Large text (3xl–6xl), Josefin Sans, font-light
- Each word reveals from dim (0.12) to visible (0.85) as user scrolls
- Quote about backend philosophy

### 4. About Me
- Section header: copper asterisk ✱ + "ABOUT ME" uppercase tracking-wide
- Title: "This is me. I'm **Fajla Rabby**."
- Full bio paragraphs in white/50
- Stats row: Anton font numbers in copper, labels in white/40

### 5. My Stack (Skills)
- Same header style with asterisk
- Grid of skill categories (3 columns desktop)
- Each category: Josefin Sans title + pill-shaped border tags
- Tags: border-white/10, text-white/50, hover reveals copper border

### 6. Selected Projects
- Same header style
- Numbered list: `_01.`, `_02.` in mono
- Title: large Josefin Sans, white/50, hover → copper
- Tech stack: dot-separated, white/30
- Hover shows external link icons
- Cursor shows floating image preview if project has image

### 7. Blog
- List style with border separators
- Date, title, tags
- Arrow icon top-right, reveals on hover
- Title hover → copper

### 8. Testimonials
- 3-column grid
- Left border accent (white/10)
- Quote text in italic, white/40
- Author name + role below

### 9. Contact
- Two columns: text left, form right
- Form inputs: border-bottom only, transparent bg, focus → copper border
- CTA: copper button, uppercase
- Email displayed in Anton font, copper color

### 10. Footer
- Minimal: copyright text, white/25, centered
- Top border white/5

### 11. Vertical Email Sidebar
- Fixed bottom-left, xl:visible only
- Anton font, vertical-rl writing mode
- White/40, hover → white/80

## Data Architecture
All content in `/src/data/portfolio.json`:
```json
{
  "personal": { name, title, taglines, funLine, shortBio, fullBio, email, location, avatar, resumeUrl, currentWork },
  "social": [{ platform, url, icon }],
  "projects": [{ title, description, tech, liveUrl, githubUrl, image, featured }],
  "skills": [{ category, items: [{ name, icon }] }],
  "testimonials": [{ name, role, company, text, avatar }],
  "blog": [{ title, date, excerpt, url, tags }],
  "stats": [{ label, value }]
}
```

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis (smooth scroll)
- Lucide React (icons)
- Google Fonts: Anton, Josefin Sans, JetBrains Mono

## SEO
- Meta tags + Open Graph
- Semantic HTML
- Accessible (keyboard nav, aria-labels)
