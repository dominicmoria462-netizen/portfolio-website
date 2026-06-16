# TODO

- [x] Add MySQL server environment template: `server/.env.example`
- [x] Add DB initialization script: `server/init-db.js` (applies `database/portfolio.sql`)
- [x] Make `/api/health` verify DB connectivity using existing MySQL pool
- [x] Update `portfolio-website/README.md` with MySQL setup + init-db instructions
- [ ] (Optional) Add npm scripts like `npm run init-db` for easier setup
- [x] Added Python FastAPI backend alternative (`portfolio-website/py-backend/`)
- [ ] Test end-to-end:
  - Run DB init (once MySQL is reachable)
  - Start either backend (Node or FastAPI) and verify:
    - `/api/projects`
    - `/api/skills`
    - `/api/contact`
  - Start frontend and verify UI renders data from API


