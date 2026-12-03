# Devashish & Sneha — Reception Invitation

A Next.js 14, React, TypeScript, Tailwind CSS and Framer Motion wedding reception invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

## Deploy to Vercel

Import the GitHub repository as a **Next.js** project. The repository root must contain `app/` and `package.json`. Set Vercel **Root Directory** to `./` (repository root), then deploy. See [VERCEL-DEPLOY-FIX.md](./VERCEL-DEPLOY-FIX.md) if Vercel reports that it cannot find an `app` or `pages` directory.

## Wedding details

Edit `config/wedding.ts` to update names, reception date/time, venue and map directions. Replace `public/wedding-couple.jpg` to change the couple photo.

## Project structure

- `app/` — Next.js App Router pages and global styles
- `components/` — Invitation and envelope animation
- `config/` — Wedding content
- `public/` — Images and illustrations
- `DESIGN-PROMPT.md` — Visual direction and design brief
