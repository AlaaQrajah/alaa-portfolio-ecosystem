# Alaa Qrajah — 3-Folder Clean Architecture Monorepo

Production-grade **Bilingual (Arabic RTL / English LTR)** Personal Portfolio Ecosystem structured as 3 decoupled applications following **Clean Architecture (`entities`, `useCases`, `services`, `adapters`, `frameworks`, `presentation`)**:

1. **`frontend/`** — Public Portfolio Web App (React + Vite, port `5173`)
2. **`dashboard/`** — Standalone Admin Command Center (React + Vite, port `5174`)
3. **`backend/`** — Centralized Headless RESTful API (Next.js App Router + MongoDB/Mongoose, port `5000`)

---

## Local Development

### 1. Install dependencies for all 3 apps

```bash
npm run install:all
```

### 2. Configure environment variables

Copy `.env.example` to `.env` (already pre-configured for local dev):

- `backend/.env`: `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `FRONTEND_URL`, `DASHBOARD_URL`
- `frontend/.env`: `VITE_API_URL=http://localhost:5000/api`, `VITE_DASHBOARD_URL=http://localhost:5174`
- `dashboard/.env`: `VITE_API_URL=http://localhost:5000/api`, `VITE_PORTFOLIO_URL=http://localhost:5173`

### 3. Seed MongoDB & Launch all 3 servers together

```bash
npm run seed
npm run dev
```

- **Public Portfolio:** `http://localhost:5173`
- **Admin Dashboard:** `http://localhost:5174` (routes: `/`, `/login`, `/projects`, `/skills`, `/experience`, `/messages`, `/profile`)
- **Headless API:** `http://localhost:5000/api`

### 4. Run Clean Architecture Core Unit Tests

```bash
npm run test:core
```

---

## Independent CI/CD Deployment (Vercel)

Deploy **3 separate Vercel projects** from this same GitHub repository:

1. **Backend Project (`Root Directory: backend`)**
   - Env vars: `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `FRONTEND_URL`, `DASHBOARD_URL`, `CORS_ORIGIN`.
   - Disable Vercel Authentication if public API access is required, then run `POST https://<backend-domain>/api/seed` once.
2. **Frontend Project (`Root Directory: frontend`, Framework: `Vite`)**
   - Env vars: `VITE_API_URL=https://<backend-domain>/api`, `VITE_DASHBOARD_URL=https://admin.your-domain.com` (optional).
3. **Dashboard Project (`Root Directory: dashboard`, Framework: `Vite`)**
   - Env vars: `VITE_API_URL=https://<backend-domain>/api`, `VITE_PORTFOLIO_URL=https://your-domain.com`.
