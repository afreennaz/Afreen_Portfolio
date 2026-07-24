# Afreen Naz A — Personal Portfolio

Full-stack portfolio project: React frontend, Node.js/Express backend, PostgreSQL database.

## Structure
```
afreen-portfolio/
├── frontend/   React (Vite) app
└── backend/    Express API + PostgreSQL
```

## 1. Database setup (PostgreSQL)
```bash
createdb portfolio_db
psql -U postgres -d portfolio_db -f backend/schema.sql
```

## 2. Backend
```bash
cd backend
npm install
cp .env.example .env      # edit with your DB credentials
npm run dev                # http://localhost:5000
```

## 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env       # set VITE_API_BASE to your backend URL
npm run dev                 # http://localhost:5173
```

The contact form on the site POSTs to `/api/contact`, which the backend
saves into the `contact_messages` table in PostgreSQL. `GET /api/contact`
lets you view submitted messages (for your own use, e.g. via Postman).

## 4. Deployment
- **Frontend**: `npm run build` in `frontend/`, then deploy the `dist/` folder to Netlify or Vercel.
- **Backend + DB**: Render, Railway, or Supabase all offer free-tier Node + PostgreSQL hosting.
  Set `DATABASE_URL` (and `PGSSL=true` if required) in the backend's environment variables.
- Update `VITE_API_BASE` in the frontend's env to point at your deployed backend URL, then rebuild.
