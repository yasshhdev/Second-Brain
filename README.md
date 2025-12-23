# Second Brain

Full-stack app for saving links, organizing them by type, and sharing a read-only view of your collection. The repository contains:

- `second-brain-be`: Express + MongoDB API with JWT auth.
- `second-brain-fe`: React + TypeScript + Vite frontend that consumes the API.

## Features
- User signup/signin with hashed passwords and JWT-based auth.
- Add, list, and delete saved content (YouTube/Twitter links) scoped to the authenticated user.
- Generate or revoke a shareable link for your collection; public endpoint to fetch content by share link.
- Frontend dashboard with modal-driven content creation, deletion, and link sharing UI.

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose), Zod, JWT, bcrypt, TypeScript.
- Frontend: React, TypeScript, Vite, Axios, Tailwind styles, React Router.

## Getting Started
### Prerequisites
- Node.js 18+ and npm
- MongoDB connection string

### Backend (`second-brain-be`)
1) Copy `example.env` to `.env` and fill in values:
   ```
   MONGO_URI=<your-mongodb-uri>
   JWT_SECRET=<jwt-secret>
   ```
2) Install dependencies:
   ```bash
   cd second-brain-be
   npm install
   ```
3) Run:
   - Dev: `npm run dev`
   - Build: `npm run build`
   - Start (from build): `npm start`
4) API runs on `http://localhost:3000`.

### Frontend (`second-brain-fe`)
1) Install dependencies:
   ```bash
   cd second-brain-fe
   npm install
   ```
2) Run:
   - Dev: `npm run dev`
   - Build: `npm run build`
   - Preview build: `npm run preview`
3) By default Vite serves on `http://localhost:5173`.

## API Overview
- `POST /signup` – Create user (validates password strength).
- `POST /signin` – Login, returns JWT.
- `POST /content` – Create content (requires `token` header).
- `GET /get-content` – List content for user (requires `token` header).
- `POST /delete-content` – Delete content by title (requires `token` header).
- `POST /genrate-link` – Create or delete share link for user based on `dowant` boolean (requires `token` header).
- `POST /see-my-content` – Public endpoint to view content via share link hash.

## Git Setup (ready to push)
Run these from the repo root:
```bash
git init
git remote add origin https://github.com/yasshhdev/Second-Brain
git add .
git commit -m "chore: initial project setup"
git push -u origin main
```

## Notes
- Secrets are not committed; keep your `.env` out of version control (see `.gitignore`).
- The frontend expects the backend at `http://localhost:3000`; update `src/Backend_links.tsx/Links.tsx` if your API URL differs.

