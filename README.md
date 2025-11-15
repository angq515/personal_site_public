# Lumen Atelier · Personal Site Monorepo

A public-ready template for a calm, lightweight web studio. The live inspiration for this repo is available at [gobyteflow.com](https://gobyteflow.com/), which showcases the same layout, typography, and motion cues in production.

## Visual Overview

| Home (hero, stats, CTA) | Projects (card grid) |
| --- | --- |
| ![Homepage preview](docs/screenshots/home.png) | ![Projects page preview](docs/screenshots/projects.png) |

The screenshots above were captured from the reference site so GitHub visitors can immediately see the aesthetic before cloning.

## Highlights

- **Next.js 16 + React 19** with App Router, Server Components, and shadcn/ui primitives.
- **Content-first editing** via TypeScript files in `frontend/content`, no CMS required.
- **Studio voice** baked into navigation, hero copy, about, experience, and project cards.
- **Future-friendly backend** scaffold planned with FastAPI + uv once contact/automation endpoints are ready.

## Repository Layout

```
personal_site_public/
├─ frontend/           # Next.js application (Lumen Atelier site)
├─ backend/            # FastAPI service (scaffold coming soon)
├─ docs/screenshots/   # README imagery generated from gobyteflow.com
├─ main.py             # Scratch Python entry point
├─ pyproject.toml      # uv-managed Python dependencies
└─ README.md           # You are here
```

## Getting Started

### Prerequisites

- Node.js ≥ 20.9
- pnpm ≥ 9 (recommended; npm works but the lockfile targets pnpm)
- Python ≥ 3.11 with [uv](https://github.com/astral-sh/uv#installation) for backend tooling

### Frontend Quick Start

```bash
cd frontend
pnpm install
pnpm dev
```

Useful scripts:

- `pnpm build` – generate a production bundle
- `pnpm start` – serve the production build locally
- `pnpm lint` – run ESLint across the project
- `pnpm cf:build` – build with `@cloudflare/next-on-pages`

### Editing Content

All copy, nav links, project cards, and footer details live in `frontend/content/`. Each file mirrors a section:

- `home.ts` – hero, stats, featured cards
- `about.ts` – studio bio and skill tags
- `experience.ts` – timeline cards
- `projects.ts` – showcase cards
- `navigation.ts` + `footer.ts` – shared chrome

Update the strings, links, or tech stacks and the UI reflects the changes instantly while `pnpm dev` runs.

## Backend Preview

The FastAPI service will land in `backend/`. You can still prepare the environment today:

```bash
uv venv
source .venv/bin/activate
uv sync
uv run main.py
```

Once the API surfaces (contact form, automation hooks, etc.), expect a command such as:

```bash
uv run fastapi dev
```

## Deployment

- **Frontend:** deploy `frontend/` to Vercel or any Node-compatible host (ensure `pnpm build` runs in CI).
- **Backend:** once available, push the FastAPI service to Fly.io, Railway, Azure, or any uv-friendly Python platform.

## Inspiration & Credits

- Visual system, layout, and copy tone follow the public example at [gobyteflow.com](https://gobyteflow.com/).
- Screenshots in `docs/screenshots/` were generated from that site so visitors get an immediate preview.

## Roadmap

- [ ] Scaffold the FastAPI backend endpoints.
- [ ] Flesh out `/blog`, `/contact`, and `/ai-demo` routes with real data sources.
- [ ] Add CI for linting, type-checking, and Playwright smoke snaps.
