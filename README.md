# Alaa Qrajah — Bilingual Portfolio & Headless Admin Dashboard

Production-grade **Arabic (RTL) / English (LTR)** Personal Portfolio and decoupled **Headless REST API + Admin Dashboard** built with React, Vite, Tailwind CSS, Zustand, TanStack Query, Next.js App Router API, and MongoDB/Mongoose.

## Project Structure

- `frontend/` — React + Vite SPA (Public Portfolio `/` & Protected Admin Dashboard `/admin`)
- `backend/` — Headless Next.js App Router REST API (`/api/*`) + MongoDB/Mongoose

## Local Development

```bash
npm run install:all
npm run seed
npm run dev
```

## Deploying to Vercel (2 Projects from 1 GitHub Repo)

1. **Backend Project** (`Root Directory: backend`)
   - Set environment variables: `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGIN`.
   - Deploy and run `POST https://<backend-url>/api/seed` once to initialize MongoDB.
2. **Frontend Project** (`Root Directory: frontend`)
   - Set environment variable: `VITE_API_URL=https://<backend-url>/api`.
   - Deploy, then add the deployed frontend URL to `CORS_ORIGIN` on the backend project.
