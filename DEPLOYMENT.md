# Deployment Guide

## Backend (NestJS + Prisma + PostgreSQL)

### Platform: [Render / Railway / AWS]

- **Build Command:** `npm install && npx prisma generate && nest build`
- **Start Command:** `npx prisma migrate deploy && node dist/main.js`
- **Environment Variables Set:**
  - `DATABASE_URL`: Neon PostgreSQL connection string
  - `JWT_SECRET`: Secure random string for token signing
  - `PORT`: 3000 (or platform default)

### Issues Resolved

- **Prisma Client Not Generated:** Added `npx prisma generate` to build command. The Prisma Client is generated code and isn't committed to git, so it must be rebuilt on every deploy.
- **Database Migrations:** Used `prisma migrate deploy` (not `migrate dev`) for production safety. This applies existing migrations non-interactively without risking data loss.
- **CORS Configuration:** Updated `app.enableCors()` in `main.ts` to allow requests from the deployed frontend URL.

## Frontend (React + Vite)

### Platform: [Vercel / Netlify]

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables Set:**
  - `VITE_API_URL`: Points to deployed backend URL (e.g., `https://your-api.onrender.com`)

### Issues Resolved

- **SPA Routing 404s:** Configured rewrite rule to redirect all paths to `index.html` so React Router can handle client-side navigation.
- **API URL Mismatch:** Ensured `VITE_API_URL` points to production backend, not `localhost:3000`.

## Live URLs

- **Frontend:** [YOUR_VERCEL_URL_HERE]
- **Backend:** [YOUR_RENDER_URL_HERE]
