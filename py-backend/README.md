# Python (FastAPI) backend

## Setup
1. Install dependencies
   ```bash
   cd portfolio-website/py-backend
   pip install -r requirements.txt
   ```

2. Configure environment
   ```bash
   cp .env.example .env
   ```

3. Run
   ```bash
   uvicorn app:app --reload --port 5000
   ```

## Endpoints
- GET `/api/health`
- GET `/api/projects`
- GET `/api/skills`
- POST `/api/contact`

