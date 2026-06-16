# Portfolio Website (Full-Stack)

**Live demo:** _(add your deployed URL here)_

A full-stack portfolio website template built with:
- **Frontend:** React (Vite)
- **Backend:** Node/Express (MySQL) *(also includes an optional Python/FastAPI backend)*
- **Database:** MySQL

---

## Screenshots

> Add screenshots of your deployed app here.

| Home | Projects | Skills | Contact |
|---|---|---|---|
| _(image)_ | _(image)_ | _(image)_ | _(image)_ |

---

## Tech stack

- React
- Vite
- Node.js + Express
- MySQL
- FastAPI (optional alternative backend)

---

## Features

- Projects & skills pages powered by API
- Contact form that posts to backend
- Database-backed content with seed data
- Frontend fallback sample data if API is unreachable

---

## Installation & Setup

### 1) Database (MySQL)

1. Install & start MySQL.
2. Configure backend env:
   - Create `portfolio-website/server/.env`
   - Copy `portfolio-website/server/.env.example` → `portfolio-website/server/.env`
   - Set:
     - `DB_HOST`
     - `DB_USER`
     - `DB_PASSWORD`
     - `DB_NAME`
3. Initialize schema + seed data:

```bash
cd portfolio-website/server
node init-db.js
```

### 2) Backend (Node/Express)

```bash
cd portfolio-website/server
npm install
npm run dev
```

Backend should start on the port specified in `server/.env`.

### 3) Frontend (React)

```bash
cd portfolio-website/client
npm install
npm run dev
```

If you use an env file, set:
- `client/.env` → `VITE_API_BASE_URL=http://localhost:<BACKEND_PORT>`

---

## API Endpoints

- `GET  /api/health`
- `POST /api/contact`
- `GET  /api/projects`
- `GET  /api/skills`

---

## Contact

- **Name:** _(your name)_
- **Email:** _(your email)_
- **Portfolio:** _(your URL)_
- **GitHub:** _(your GitHub username)_

---

## Folder structure

- `client/` - React SPA (Vite)
- `server/` - Express API
- `py-backend/` - Optional FastAPI alternative
- `database/` - SQL schema + seed data

