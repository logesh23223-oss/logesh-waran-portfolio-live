# Logesh Waran — Developer Portfolio

Personal developer portfolio website for **Logesh Waran**, a B.Tech Computer Science and Engineering (AI & ML) undergraduate at **REVA University, Bengaluru**, showcasing academic background, technical stack, featured projects, printable resume, and contact channels.

## Overview

The application is a responsive single-page portfolio organized into five primary sections:

- **Intro (`HeroSection`)**: Profile introduction, role summary, workspace visual, quick navigation to projects and resume, and key academic/hackathon highlights.
- **Education & Achievements (`EducationSection`)**: B.Tech CSE (AI & ML) degree details (expected graduation 2029), core academic focus areas, certifications (IBM Online Learning, Udemy, NPTEL), and recognitions (Smart India Hackathon 2026 Offline Multimodal AI prototype and 94% NPTEL coursework score).
- **Technical Skills (`SkillsSection`)**: Interactive category filtering (`All Stack`, `Programming Languages`, `Web & App`, `Backend`, `Databases`, `Development Tools`) powered by centralized portfolio data.
- **Featured Projects (`ProjectsSection`)**: Project showcase for **Campus Connect** and **Campus Expense Tracker**, including modal-based Architecture & Engineering Notes, implementation highlights, and GitHub links.
- **Resume (`ResumeSection`)**: Structured, print-ready curriculum vitae layout with a one-click `Download / Print Resume` action styled for A4 print output.
- **Contact (`ContactSection`)**: Direct links (Email, LinkedIn, GitHub, Location) and a client-side validated message composer that prepares a prefilled `mailto:` inquiry.

## Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tooling**: Vite 8 (`@vitejs/plugin-react`, `esbuild`)
- **Styling & Typography**: Tailwind CSS v4 (`@tailwindcss/vite`), Bricolage Grotesque, Plus Jakarta Sans, and JetBrains Mono
- **Icons**: Lucide React (`lucide-react`)
- **Additional Tooling / Dependencies**: Express, dotenv, Motion, `@google/genai`, `tsx`

## Project Structure

```text
.
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/
    │   └── images/
    ├── components/
    │   ├── ContactSection.tsx
    │   ├── EducationSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── Navbar.tsx
    │   ├── ProjectsSection.tsx
    │   ├── ResumeSection.tsx
    │   └── SkillsSection.tsx
    └── data/
        └── portfolioData.ts
```

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

```bash
npm install
```

### Development

Starts the Vite development server on port `3000`:

```bash
npm run dev
```

### Build & Typecheck

```bash
# Typecheck with TypeScript
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build
npm run preview
```

## Contact

- **Email**: `logesh23223@gmail.com`
- **GitHub**: [github.com/logesh23223-oss](https://github.com/logesh23223-oss)
- **LinkedIn**: [linkedin.com/in/logesh-waran-76676739a](https://www.linkedin.com/in/logesh-waran-76676739a)
