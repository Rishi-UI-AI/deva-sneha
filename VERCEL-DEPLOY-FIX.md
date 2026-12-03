# Vercel deployment fix

The error `Couldn't find any pages or app directory` means Vercel is building from a folder that does not contain the Next.js application.

## Expected GitHub repository root

The repository root must contain these items directly:

- `app/`
- `components/`
- `config/`
- `public/`
- `package.json`
- `next.config.mjs`
- `tsconfig.json`
- `tailwind.config.ts`
- `postcss.config.mjs`

Do not upload the ZIP file itself. Extract it first, then upload the contents of the extracted project folder to the repository root. `package.json` and `app/` must be visible on the repository's first page.

## Vercel settings

1. Open Vercel Dashboard and select the project.
2. Go to Settings → General → Build & Development Settings.
3. Set **Root Directory** to `./` (repository root). Do not select a nested folder unless you intentionally put the app there.
4. Framework Preset: **Next.js**.
5. Build Command: `npm run build` (or leave the Next.js default).
6. Install Command: `npm install` (or leave the default).
7. Save, then open Deployments and redeploy the latest commit.

## If the error remains

Open the GitHub repository `https://github.com/Rishi-UI-AI/Devashish-Sneha` and verify that `app/` and `package.json` are visible at the top level. If they appear inside another folder, either move the project contents up to the repository root, or set Vercel's Root Directory to that exact folder.

The npm warning about `cache-dir` is not the cause of the missing `app/` directory error.
