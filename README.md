# react-portfolio-template

A modern, responsive developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion.

**[Live Demo](https://AjinkyaGokhale.github.io/react-portfolio-template)**

## Preview

Dark cosmic theme with glassmorphism, smooth animations, and sections for About, Experience, Skills, Projects, Education, and Contact.

---

## Tech Stack

- **React** + **TypeScript**
- **Tailwind CSS** v3
- **Framer Motion** (animations)
- **Heroicons** (icons)

---

## Quick Start

### 1. Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

```bash
node --version
npm --version
```

### 2. Clone the repo

```bash
git clone <your-repo-url>
cd portfolio
```

### 3. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 4. Start the dev server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Customize Your Info

All your personal data is in one file:

```
src/data/cv.ts
```

Edit it to update your name, role, email, links, experience, skills, projects, and education. The entire site updates automatically.

```ts
export const personalInfo = {
  name: "Your Name",
  role: "Your Role",
  email: "you@example.com",
  phone: "+1 234 567890",
  location: "Your City, Country",
  github: "https://github.com/yourhandle",
  linkedin: "https://linkedin.com/in/yourhandle",
  about: "A short bio about yourself...",
};
```

---

## Build for Production

```bash
npm run build
```

Output goes to the `build/` folder — ready to deploy to Netlify, Vercel, GitHub Pages, etc.

### Deploy to Netlify (easiest)

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com) → drag and drop the `build/` folder

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── Icons.tsx
├── data/
│   └── cv.ts         # All your personal data lives here
├── App.tsx
└── index.css
```

---

## Common Issues

**`npm install` fails:**
```bash
npm install --legacy-peer-deps
```

**Styles not loading / Tailwind not working:**
```bash
rm -rf node_modules/.cache
npm start
```

**Port 3000 already in use:**
```bash
# Kill the process on port 3000
kill $(lsof -ti:3000)
npm start
```
