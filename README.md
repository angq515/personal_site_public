# Personal Site Monorepo

A modern personal site template for a small creative studio. This repository holds the Next.js frontend that is live today and the upcoming FastAPI backend that will power contact forms and interactive demos.

## Tech Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS with shadcn/ui component primitives
- pnpm for frontend dependency management
- Python 3.11+ managed with uv; FastAPI service planned

## Repository Layout

```
personal_site/
├─ frontend/         # Next.js application
├─ backend/          # FastAPI service (scaffold coming soon)
├─ main.py           # Scratch Python entry point
├─ pyproject.toml    # uv-managed Python dependencies
└─ AI-Instruction.md # Build plan and architecture notes
```

## Prerequisites

- Node.js ≥ 20.9
- pnpm ≥ 9 (or npm if you must, but the lockfile targets pnpm)
- Python ≥ 3.11 with uv (`pip install uv` or see https://github.com/astral-sh/uv#installation)

## Frontend Quick Start

```bash
cd frontend
pnpm install
pnpm dev
```

Additional scripts:

- `pnpm build` – generate a production bundle
- `pnpm start` – serve the production build locally
- `pnpm lint` – run ESLint across the project

### Updating Site Content

- All marketing copy, skill tags, project cards, and navigation details live in `frontend/content/`.
- Each file maps to a page or shared region (`home.ts`, `about.ts`, `projects.ts`, `contact.ts`, `navigation.ts`, `footer.ts`, etc.).
- Edit these TypeScript files to customise text or links. Components import the content directly, so changes reload instantly when `pnpm dev` is running.

## Python / Backend Setup

The backend service code will live in `backend/`. Until it is scaffolded you can still prepare the environment with uv:

```bash
uv venv
source .venv/bin/activate
uv sync
uv run main.py
```

Once the FastAPI app is added, expect to run a command such as `uv run fastapi dev` to boot the API at `http://localhost:8000`.

## Deployment

- Frontend: deploy `frontend/` to Vercel or any Node-compatible platform (`pnpm build` as part of the pipeline).
- Backend: deploy the FastAPI service (once available) to a Python host such as Fly.io, Railway, or Azure.

## Contributing & Next Steps

- Scaffold the `backend/` FastAPI project with uv-managed dependencies.
- Flesh out the Next.js routes for `/projects`, `/blog`, `/contact`, and `/ai-demo`.
- Add CI (lint, typecheck, tests) once both halves are in place.
