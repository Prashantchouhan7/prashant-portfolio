# Prashant Chouhan — Portfolio

![Prashant Chouhan Portfolio Thumbnail](public/og-thumbnail.png)

Modern, professional personal portfolio website for **Prashant Chouhan**, Junior Software Engineer specializing in backend development, AI/LLM applications, REST APIs, cloud services, and automation.

---

## Overview

- **Name:** Prashant Chouhan
- **Role:** Junior Software Engineer | Backend Developer | AI & LLM Developer
- **Location:** Indore, Madhya Pradesh, India
- **Email:** prashantchouhan771@gmail.com
- **Phone:** +91 6263955541
- **LinkedIn:** [linkedin.com/in/prashant-chouhan-o04](https://linkedin.com/in/prashant-chouhan-o04)
- **GitHub:** [github.com/Prashantchouhan09](https://github.com/Prashantchouhan09)

---

## Features

- **Dark-First Modern Developer Aesthetic:** Sophisticated dark slate interface with cyan/emerald highlights, subtle ambient glow, and high-contrast typography.
- **Hero & Interactive Terminal:** Live interactive code window showcasing Python data models, pipeline abstractions, and Model Context Protocol (MCP) server endpoints.
- **DocuProx Asynchronous Architecture Visualizer:** Interactive flow diagram illustrating decoupled REST API → Amazon S3 & SQS → AWS Lambda Worker → Structured JSON extraction.
- **Categorized Technical Competencies:** Filterable skills matrix for Languages, AI/LLM, Backend & APIs, Cloud & DevOps, Databases, and Tools.
- **Full Professional Experience & Timeline:** Details on backend engineering at Xccelerance Technologies, including all 21 key technologies from the resume.
- **Education, Certifications & Achievements:** B.Tech in AI & Data Science (CGPA 7.12), NPTEL Elite+Silver, AWS Academy Cloud Foundations, and Hackwave 36-hr National Hackathon.
- **Direct Contact & Message Client Dispatch:** Quick one-click copy email, phone link, and direct message sender with client-side mailto fallback.
- **Resume Download & Preview:** Real, high-fidelity PDF resume generated and downloadable directly at `/resume/prashant-chouhan-resume.pdf`.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Motion
- **PDF Generation:** PDF-Lib

---

## Project Structure

```text
portfolio/
├── public/
│   └── resume/
│       └── prashant-chouhan-resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── ResumeModal.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Local Development

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## Build

Compile production assets:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

---

## GitHub Pages Deployment

The repository is configured with a relative base (`./`) in `vite.config.ts`, ensuring compatibility with custom domains or subpaths such as `https://prashantchouhan09.github.io/Portfolio/`.

To deploy:
1. Push code to GitHub repository `Prashantchouhan09/Portfolio`.
2. Configure GitHub Pages under repository **Settings > Pages** to deploy from GitHub Actions or the `gh-pages` branch.
3. Build output is generated in the `dist/` directory with `npm run build`.
