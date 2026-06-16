# Portfolio Website (Full-Stack)

A full-stack portfolio website template: React (frontend) + Node/Express (backend) + MySQL (database).

## Project layout
- `client/` - React SPA (Vite)
- `server/` - Express API
- `database/` - SQL schema + seed data

## 1) Database (MySQL)
1. Install & start MySQL.
2. Create `server/.env`:
   - Copy `server/.env.example` -> `server/.env`
   - Update `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (example: `portfolio`)
3. Initialize schema & seed data:
   - From `portfolio-website/server/` run:
     ```bash
     node init-db.js
     ```


## 2) Backend (Node/Express)
### Install
```bash
cd server
npm install
```

### Env
Create `server/.env` (copy from `server/.env.example`) and set:
- `PORT`
- `CLIENT_ORIGIN`
- MySQL: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`

### Run
```bash
npm run dev
```

## 2b) Backend (Python/FastAPI) - alternative
### Install
```bash
cd py-backend
pip install -r requirements.txt
```

### Env
Create `py-backend/.env` (copy from `py-backend/.env.example`).

### Run
```bash
uvicorn app:app --reload --port 5000
```

## 3) Frontend
### Install
```bash
cd client
npm install
```

### Env (optional)
Create `client/.env`:
- `VITE_API_BASE_URL=http://localhost:5000`

### Run
```bash
npm run dev
```


## Endpoints
- `GET  /api/health`
- `POST /api/contact`
- `GET  /api/projects`
- `GET  /api/skills`

## Notes
- If the UI can’t reach the API, Projects/Skills pages show sample fallback data.

