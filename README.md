# Jelly Portfolio Site

A personal portfolio website built with React, TypeScript, and Vite.

This project presents Jelly Misa Latoy's professional profile as a Registered Psychometrician, including experience, skills, credentials, education, references, and contact details.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Lucide icons

## Features

- Hero section with profile image and quote
- About section with core value highlights
- Experience timeline/cards
- Skills showcase
- Credentials and education
- References and contact section
- Smooth reveal animations and preloader
- Mobile navigation and responsive layout

## Project Structure

```text
.
|- public/
|- src/
|  |- components/
|  |  |- sections/
|  |  |  |- AboutSection.tsx
|  |  |  |- ContactSection.tsx
|  |  |  |- CredentialsSection.tsx
|  |  |  |- EducationSection.tsx
|  |  |  |- ExperienceSection.tsx
|  |  |  |- HeroSection.tsx
|  |  |  |- ReferencesSection.tsx
|  |  |  |- SkillsSection.tsx
|  |  |- ui/
|  |- data/
|  |  |- portfolio-content.js
|  |- image/
|  |- App.tsx
|  |- index.css
|  |- main.tsx
|- package.json
|- vite.config.ts
|- README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended latest LTS)
- npm

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## How to Update Portfolio Content

Most of the portfolio text/content is centralized in:

- `src/data/portfolio-content.js`

You can update:

- Hero details (name, field, quote, summary)
- About section values
- Experience entries
- Skills list
- Licenses/credentials
- Education history
- References
- Contact details and social links

## Section Order

Sections are rendered in `src/App.tsx` in this order:

1. Hero
2. About
3. Experience
4. Skills
5. Credentials
6. Education
7. References
8. Contact

## Styling Notes

- Global styles and theme variables are defined in `src/index.css`.
- Component-level layout and utility classes are in each section file under `src/components/sections`.

## Deployment

Any static hosting provider that supports Vite output can be used.

General process:

1. Run `npm run build`.
2. Deploy the generated `dist/` folder.

Popular options:

- Vercel
- Netlify
- GitHub Pages

## Maintenance Tips

- Keep `portfolio-content.js` as the single source of truth for content.
- Re-check responsive behavior after changing long text fields (especially quote, headings, and role titles).
- Run `npm run lint` before publishing updates.
