# mehrdadkhani.com

Personal portfolio of Mehrdad Khani. Next.js static export, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

- Content lives in `src/data/resume.tsx` (projects, stages, dates, per-company `?for=` landings).
- Card scenes live in `src/components/visuals.tsx`.
- Local: `pnpm install && pnpm dev`. Build: `pnpm build` (writes `out/`).

Based on the MIT-licensed Magic UI portfolio template by Dillion Verma (see `LICENSE-template-magicui`).
