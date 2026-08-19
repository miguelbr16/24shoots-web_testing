# AGENTS.md

## Cursor Cloud specific instructions

### Repository layout gotcha (read first)

The `main` branch currently contains **only** this file and `README.md` — the actual
Next.js application does **not** live on `main` yet. The app is developed on stacked
feature branches:

- `cursor/minimal-nextjs-base-d8a5` — bare Next.js 15 scaffold.
- `cursor/media-infrastructure-d8a5` — adds the media pipeline (`scripts/media/**`, `sharp`).
- `cursor/home-phase1-d8a5` — most complete; design system, navigation and the Home prototype.

To run or test the site you must be on a branch that contains it (e.g.
`cursor/home-phase1-d8a5`). On `main` there is no `package.json`, so dependency
installation and all app commands are no-ops until the feature work is merged.

### Stack

- Next.js 15 (App Router) + React 19 + TypeScript, package manager **npm** (`package-lock.json`).
- Requires Node.js 20+ (the base image ships Node 22).
- The optional media pipeline uses **FFmpeg** + **ffprobe** (already installed in the base image) and **sharp** (an npm devDependency).

### Running, building, and checking (single service — the web app)

Standard scripts are defined in `package.json`; use them directly:

- Dev server: `npm run dev` → http://localhost:3000 (Next.js dev, hot reload).
- Production build: `npm run build`. Note its `prebuild` hook runs `npm run media:validate` first.
- Serve production build: `npm run start`.
- Type check: `npx tsc --noEmit` (there is **no** `lint` script and no ESLint config; `next build` also runs Next's built-in type checking).
- There is **no** automated test framework/scripts in this repo yet.

### Media pipeline (optional dev tooling, not needed to run the site)

- Process a master into web derivatives: `npm run media:process -- <slug>` (auto-detects video vs. photo; `media:process:video` / `media:process:photo` force one).
- Validate committed media budgets: `npm run media:validate`.
- Masters/originals and full-size videos are gitignored (see `.gitignore`); the site renders placeholder SVGs when derivatives are absent, so `npm run dev` works without any media processing.
