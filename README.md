# Between Two Worlds

An interactive educational web exhibition exploring the boundary between sleep and wakefulness — **sleep physiology, sleep paralysis, and lucid dreaming** — designed with a calm, editorial, dreamlike aesthetic and grounded strictly in peer-reviewed research.

## Scientific Sources

All scientific explanations, verified statistics, and limitations in this project are drawn from:

1. **Ableidinger, S., & Holzinger, B. (2023).** *Sleep Paralysis and Lucid Dreaming—Between Waking and Dreaming: A Review about Two Extraordinary States.* Journal of Clinical Medicine, 12(10), 3437.
   - Journal link: https://www.mdpi.com/2077-0383/12/10/3437
   - PubMed Central mirror: https://pmc.ncbi.nlm.nih.gov/articles/PMC10218966/
2. **Carley, D. W., & Farabi, S. S. (2016).** *Physiology of Sleep.* Diabetes Spectrum, 29(1), 5–9.
   - PubMed Central link: https://pmc.ncbi.nlm.nih.gov/articles/PMC4755451/

> **Disclaimer:** This website is for educational purposes only and is not a medical diagnosis or treatment resource.

## Features & Sections

- **Hero — *Between Two Worlds***: Animated moon, drifting clouds, sleeping silhouette with a subtle neural constellation, scroll parallax, and navigation buttons (*Explore the Science* / *Enter the Dream*).
- **Section A — Understanding Sleep**: Interactive 8-hour sleep-cycle hypnogram with animated EEG waveforms (`Wake`, `N1`, `N2`, `N3`, `REM`), brain activity vs. muscle tone indicators, NREM/REM proportion chart, and interactive Sleep–Wake Circuit (`SCN`, `VLPO`, `Ascending Arousal System`).
- **Section B — Sleep Paralysis**: Non-horror scientific explanation of REM muscle atonia mismatch with an interactive human body map highlighting **Intruder**, **Incubus**, and **Vestibular-Motor** hallucinations.
- **Section C — Lucid Dreaming**: Interactive twilight dreamscape with a **Non-Lucid Fog / Lucid Clarity** toggle and six clickable dream symbols revealing science about metacognition, dream control limits, REM sleep, prevalence, and research methods.
- **Section D — Sleep Paralysis vs. Lucid Dreaming**: Draggable split comparison slider plus a 5-dimension interactive breakdown (*Awareness*, *Movement*, *Emotional Experience*, *Dream Control*, *Relationship with REM Sleep*).
- **Section E — What Does Research Actually Say?**: PRISMA selection pipeline (`107 → 44 → 35 excluded → 10 included studies`), cited prevalence and co-occurrence charts, verified Table 1 study correlation examples, study limitations, and epistemic filter tabs separating *Established Findings*, *Correlations*, *Hypotheses*, and *Unanswered Questions*.
- **Section F — Test Your Knowledge**: 12-question interactive quiz with progress bar, immediate feedback, source-cited explanations, final score summary, and restart button.
- **References Footer**: Full citations with direct links to both primary papers.
- **Navigation & Atmosphere**: Floating pill menu, mobile drawer, reading progress bar, desktop chapter rail, and subtle particle/star atmosphere respecting `prefers-reduced-motion`.

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 8** (with relative `base: './'` for easy subpath deployment)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (scroll & interactive animations)
- **Lucide React** (icons)
- **Recharts** (scientific charts)

## Folder Structure

```text
between-two-worlds/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Optional GitHub Pages auto-deploy workflow
├── src/
│   ├── components/
│   │   ├── Atmosphere.tsx      # Ambient starfield & drifting pastel washes
│   │   ├── FloatingNav.tsx     # Floating nav bar, mobile drawer & progress rail
│   │   ├── HeroSection.tsx     # Opening hero screen & moon/sleeper illustration
│   │   ├── SectionSleep.tsx    # Section A: Hypnogram, EEG waves & circuit diagram
│   │   ├── SectionParalysis.tsx# Section B: Interactive body hallucination map
│   │   ├── SectionLucidDream.tsx# Section C: Interactive lucid dreamscape
│   │   ├── SectionComparison.tsx# Section D: Split slider & 5-dimension comparison
│   │   ├── SectionResearch.tsx # Section E: PRISMA flow, charts & epistemic tabs
│   │   ├── SectionQuiz.tsx     # Section F: 12-question knowledge quiz
│   │   └── ReferencesFooter.tsx# Citations & direct links to both papers
│   ├── data/
│   │   └── scienceData.ts      # Verified scientific data & quiz content
│   ├── App.tsx                 # Main layout assembly
│   ├── index.css               # Design tokens, Tailwind import & animations
│   ├── main.tsx                # React entry point (with reduced-motion support)
│   └── vite-env.d.ts           # Vite TypeScript client types
├── .gitignore
├── index.html                  # HTML entry point & Google Fonts
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Prerequisites

- **Node.js** 18 or newer (recommended: LTS)
- **npm** 9 or newer

## Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173/`).

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run typecheck` — Run strict TypeScript type-checking (`tsc --noEmit`)
- `npm run build` — Type-check and create a production build in `dist/`
- `npm run preview` — Preview the production build locally

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml` for automatic deployment:

1. Push the repository to GitHub (branch `main`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Each push to `main` will automatically build `dist/` and publish the live site.
