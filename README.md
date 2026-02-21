# Full-Stack Blog (FastAPI + React)

## Stack

- **Backend**: FastAPI, SQLAlchemy, Alembic, JWT auth, PostgreSQL
- **Frontend**: React (Vite), React Router, protected routes
- **Docker**: Compose setup with `postgres`, `backend`, `frontend`

## Quickstart (Docker)

1. Copy env file:

```bash
cp .env.example .env
```

2. Start everything:

```bash
docker compose up --build
```

3. Open:

- Frontend: `http://localhost:5173`
- Backend API docs: `http://localhost:8000/docs`

## Local development (without Docker)

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt

cp .env.example .env
# Update DATABASE_URL to your local Postgres instance

alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## API overview

- `POST /auth/register` → returns `{ access_token, token_type }`
- `POST /auth/login` → returns `{ access_token, token_type }`
- `GET /auth/me` → returns current user (JWT required)
- `GET /posts` → list posts (JWT required)
- `GET /posts/{id}` → get post (JWT required)
- `POST /posts` → create (JWT required)
- `PUT /posts/{id}` → update (author-only)
- `DELETE /posts/{id}` → delete (author-only)

## Environment variables

### Backend (`backend/.env`)

- `DATABASE_URL` (e.g. `postgresql://postgres:postgres@localhost:5432/blogdb`)
- `SECRET_KEY`
- `ALGORITHM` (default `HS256`)
- `ACCESS_TOKEN_EXPIRE_MINUTES` (default `30`)
- `CORS_ORIGINS` (comma-separated, e.g. `http://localhost:5173`)

### Frontend (`frontend/.env`)

- `VITE_API_URL` (e.g. `http://localhost:8000`)
