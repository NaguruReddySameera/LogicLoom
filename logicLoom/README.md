# LogicLoom

React (Vite) frontend with a small **Express + MongoDB** API. Data is stored in Atlas using one MongoDB collection per entity (`AIInterview`, `Problem`, `UserProgress`, etc.).

## Prerequisites

- Node 18+
- MongoDB Atlas cluster and database user

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and set **`MONGODB_URI`** (replace `<db_password>` with your Atlas user password).
3. Optional: set **`OPENAI_API_KEY`** on the server for real LLM grading/interviews; without it the API returns small mocks so the UI still runs.

## Run locally

```bash
npm run dev
```

This starts:

- **API** — [http://localhost:3001](http://localhost:3001) (`server/index.js`)
- **Vite** — [http://localhost:5173](http://localhost:5173) (proxies `/api` and `/uploads` to the API)

Sign in at `/login` (session cookie) before features that need `user_email` / `created_by`.

## Scripts

- `npm run server` — API only
- `npm run client` — Vite only
- `npm run build` / `npm run preview` — production frontend build

## Security

Never commit `.env` or real database passwords. The connection string belongs only in server-side environment variables.
