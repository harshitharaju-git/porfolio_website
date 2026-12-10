# Harshitha.R — Personal Portfolio

A modern, responsive personal portfolio website for **Harshitha.R**, an undergraduate Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at **REVA University, Bengaluru**.

Built with React, TypeScript, Tailwind CSS, Vite, Lucide Icons, and a serverless/Express contact API.

---

## Overview

- **Default Dark Mode + Light Mode Toggle** persisted cleanly via `localStorage`
- **Responsive Navigation** with active section highlighting and mobile menu drawer
- **Hero Section** with animated role typing, portrait showcase, social links, and direct resume download
- **About & Education Timeline** presenting academic background at REVA University, Reva PU College, and Bharathi Public School
- **Technical Skills** organized into Languages, Frameworks & Libraries, Database & Backend, and Developer Tools
- **Projects Gallery** featuring *SkillSync AI* (with GitHub, LinkedIn post, and live Vercel demo), *WanderSphere*, *Vehicle Rental System*, and *TaskFlow – Smart To-Do List Application*
- **Certifications** showcasing 6 verified credentials with visual thumbnails, interactive modal previews, original PDF links, and Credly badge verification for *NPTEL (IIT Madras)*, *IBM Skills Network* (3 Python certifications), *NIELIT Calicut*, and *Google for Startups*
- **My Resume** section connected to `public/resume.pdf` with one-click download and in-app PDF viewer
- **Contact Form** backed by `/api/contact` with client & server validation, honeypot spam protection, rate limiting, and optional email forwarding

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Build Tool:** Vite
- **Backend / Serverless API:** Express (`server.ts`) & Vercel Serverless (`api/contact.ts`)
- **Deployment Target:** Vercel

---

## Project Structure

```text
porfolio_website/
├── api/
│   └── contact.ts             # Vercel serverless contact form handler
├── public/
│   ├── assets/
│   │   ├── aistudio/          # Profile photo and original certificate PDFs/images
│   │   └── certificates/      # Rendered PNG previews for NPTEL & NIELIT PDFs
│   └── resume.pdf             # One-page downloadable PDF resume
├── src/
│   ├── assets/images/         # Project showcase images
│   ├── components/            # Navbar, ThemeToggle, TypingText, Modals, Footer
│   ├── data/
│   │   └── portfolioData.ts   # Centralized portfolio copy, project links & certs
│   ├── sections/              # Hero, About, Education, Skills, Projects, Certs, Resume, Contact
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                 # SEO meta tags, OpenGraph, JSON-LD, Google Fonts
├── server.ts                  # Local Express + Vite middleware server
├── vercel.json                # Vercel Vite build configuration
└── .env.example               # Optional email delivery environment variables
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run type checks & production build:**
   ```bash
   npm run lint
   npm run build
   ```

---

## Customizing Content & Email Delivery

1. **Resume PDF:** Replace `public/resume.pdf` with your actual one-page PDF resume.
2. **Project Links & Certificates:** Update `githubUrl`, `liveUrl`, and certificate `assetUrl` values inside `src/data/portfolioData.ts`.
3. **Contact Form Email Forwarding (Optional):**
   Add either `RESEND_API_KEY` or `FORMSPREE_FORM_ID` in your local `.env` file or Vercel Project Environment Variables so form submissions forward directly to `harshitha@gmail.com`.

---

## Deployment on Vercel

1. Push this repository to GitHub (`https://github.com/harshitharaju-git/porfolio_website`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects **Vite** via `vercel.json` (`npm run build` -> `dist/`).
4. Add optional environment variables (`RESEND_API_KEY` or `FORMSPREE_FORM_ID`) in Vercel Project Settings if desired.
5. Click **Deploy**.

---

## Screenshots

After deploying or running locally, place captured screenshots in `docs/screenshots/`:

- **Desktop View:** `docs/screenshots/desktop.png`
- **Mobile View:** `docs/screenshots/mobile.png`
