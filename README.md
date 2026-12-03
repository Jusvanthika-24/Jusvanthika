# Jusvanthika Mohanraj — Personal Portfolio

Personal portfolio website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Project Structure

```text
src/
├── assets/       # Portrait & project screenshot assets
├── components/   # Reusable UI components (Navbar, Footer, Reveal, frames)
├── data/         # Editable personal profile, skills, projects, experience, education & certifications
├── hooks/        # Scroll tracking and accessibility hooks
├── pages/        # HomePage and ProjectDetailPage
├── sections/     # Page sections (Hero, About, Skills, Projects, Experience, Credentials, Contact)
├── styles/       # Design tokens and global Tailwind styles
└── types/        # TypeScript interfaces
```

## Customizing Placeholders

- **Portrait Photograph & Social Links**: Edit `src/data/profile.ts`
- **Project Mockups, Stacks & Repo/Demo URLs**: Edit `src/data/projects.ts`
- **Skills, Internships, Education, Certifications**: Edit `src/data/skills.ts`, `src/data/experience.ts`, `src/data/education.ts`, and `src/data/certifications.ts`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
```

## Deployment (GitHub + Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com) (Vite preset is auto-detected; `vercel.json` is preconfigured).
3. Deploy.
