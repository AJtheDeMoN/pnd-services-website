# PnD Services Website

A marketing website with an editable dashboard, for a planning & land development
consultancy. Two independent apps:

- **`frontend/`** — Next.js 16 (App Router, TypeScript, Tailwind CSS). Public
  pages (Home, Services, Projects, Resources, Gallery, Get in Touch) plus a
  `/dashboard` admin area for editing content.
- **`backend/`** — Express + TypeScript API, with Prisma + Postgres for storage,
  JWT cookie auth, and image uploads (Vercel Blob in production, a local
  `uploads/` folder in development).

## Content model

- **Site Settings** — name, tagline, contact details, socials (singleton).
- **Hero Slides** — homepage slider images (3-5 recommended).
- **Service Items** — bullet items under the "Plan" and "Development"
  categories (matches the site brief's Plan & Development dropdown).
- **Projects** — portfolio/case studies with a slug, summary, body, cover image.
- **Articles** — Resources page posts (slug, excerpt, body, publish state).
- **Gallery Images** — simple captioned image grid.
- **Contact Messages** — submissions from the Get in Touch form.

## Getting started

### 1. Backend

Needs a Postgres database. Locally this uses Homebrew Postgres
(`brew install postgresql@14 && brew services start postgresql@14`), with a
database made by `createdb pnd_dev`. You can paste a hosted Postgres
connection string instead.

```bash
cd backend
cp .env.example .env     # then set DATABASE_URL
npm install
npm run prisma:migrate   # applies the schema to the database
npm run db:seed          # creates the admin user + sample content
npm run dev              # http://localhost:4000
```

The seed script prints the admin login it created (from `.env`'s
`ADMIN_EMAIL` / `ADMIN_PASSWORD`, defaults to
`admin@pndservices.com.au` / `ChangeMe123!`). **Change these in `.env` and
re-seed before deploying anywhere public.**

`.env.example` lists every setting with working local-dev defaults.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev               # http://localhost:3000
```

`.env.local` points the frontend at `NEXT_PUBLIC_API_URL=http://localhost:4000`.

### 3. Use it

- Public site: http://localhost:3000
- Dashboard: http://localhost:3000/dashboard/login

## Deploying to Vercel

The frontend and backend are two separate Vercel projects from the same Git
repo. The browser only ever talks to the frontend: `next.config.ts` proxies
`/api/*` to the backend, so the login cookie stays on the frontend's domain.

**1. Push the repo to GitHub** (the project root, containing `backend/` and
`frontend/`).

**2. Backend project**
- Vercel → Add New → Project → import the repo. **Root Directory: `backend`**.
  Framework preset: Express.
- Settings → Build and Deployment → **Build Command: `npm run vercel-build`**
  (generates the Prisma client and runs `prisma migrate deploy`).
- Storage tab → Create **Prisma Postgres** and connect it (no custom prefix).
  This sets `DATABASE_URL`, which must be the direct
  `postgres://...@db.prisma.io:5432/...` URL.
- Storage tab → Create **Blob** and connect it. This sets
  `BLOB_READ_WRITE_TOKEN`.
- Settings → Environment Variables:
  - `JWT_SECRET`: output of `openssl rand -base64 48`
  - `FRONTEND_ORIGIN`: the frontend URL (fill in after step 3)
- Deploy, then check `https://<backend>.vercel.app/api/health` returns `{"ok":true}`.

**3. Frontend project**
- Import the same repo again. **Root Directory: `frontend`** (Next.js preset).
- Environment variable `NEXT_PUBLIC_API_URL` = the backend URL, e.g.
  `https://pnd-backend.vercel.app` (no trailing slash).
- Deploy. The backend must already be live, because the build fetches content
  from it.

**4. Create the admin user and sample content (once)**, from your machine,
using the database's `DATABASE_URL` (Vercel → Storage → your Prisma Postgres
database → `.env.local` tab):

```bash
cd backend
DATABASE_URL="<prisma postgres url>" \
  ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="<strong password>" \
  npm run db:seed
```

**Changing the schema later:** run `npm run prisma:migrate` locally, commit the
new folder in `prisma/migrations/`, and push. The backend's `vercel-build`
applies it to the production database on deploy.

**Limits to know:**
- Image uploads are capped at 4 MB (Vercel's request size limit is 4.5 MB).
- Vercel's Hobby plan is meant for personal, non-commercial projects. Check
  Vercel's fair-use terms before launching a business site on it.

## Notes on the stack

A few bleeding-edge defaults were pinned back to stable versions while
scaffolding this, worth knowing about if you upgrade later:

- **Prisma** is pinned to `^6` — Prisma 7 (current when this was built) moved
  the datasource URL out of `schema.prisma` and requires a driver adapter
  (e.g. `better-sqlite3`) instead of a plain `new PrismaClient()`. v6 keeps
  the simpler `url = env("DATABASE_URL")` pattern.
- **TypeScript** is pinned to `^5` in the backend — TypeScript 7 is a new
  native/Go-based compiler that removed `moduleResolution: node10` and
  `baseUrl`, and isn't yet supported by `ts-node`/`ts-node-dev`.
- **Next.js 16** is current and used as-is — App Router `params`/`searchParams`
  are `Promise`s now (`await props.params`), and Turbopack is the default
  dev/build tool.
- The `prisma` npm package's own postinstall drops agent-facing docs into
  `backend/.claude/`, `.agents/`, `.windsurf/` (`skills-lock.json` tracks the
  hashes, from the official `prisma/skills` GitHub repo). Harmless, just
  clutter — safe to delete if unwanted.

## What's not built yet

This is a starting base, not a finished site:

- No rich text editor for article/project bodies (plain textareas for now).
- No image optimization/resizing on upload. Files are stored as-is, max 4 MB.
- No automated tests.
- No git repository initialized yet at the project root (a root `.gitignore`
  is ready).
