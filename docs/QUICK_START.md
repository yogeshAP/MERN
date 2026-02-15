# MERN Quick Start (One Page)

Purpose: Run the minimal MERN Todos app locally or with Docker.

Prereqs
- Node.js (18+), npm
- MongoDB (local) or Docker
- (Optional) Docker & Docker Compose

Quick commands
1) Install deps
```bash
cd server
npm install
cd ../client
npm install
```

2) Start MongoDB
- Local: start MongoDB service
- Docker:
```bash
docker run -d --name mern-mongo -p 27017:27017 -v mern-data:/data/db mongo:6
```

3) Start server
```bash
cd server
npm run dev
```

4) Start client
```bash
cd client
npm run dev
```

Open the client URL printed by Vite (e.g. http://localhost:5173). API server: http://localhost:5000

Useful endpoints
- `GET /api/ping` → { message: "pong" }
- `GET /api/health` → uptime + DB state
- `GET/POST/PUT/DELETE /api/todos` → Todos CRUD

Run full stack with Docker Compose
```bash
docker compose up --build
# client -> http://localhost:5173
# server -> http://localhost:5000
```

Notes
- `server/.env` holds `PORT`, `MONGO_URI`, `SKIP_DB`.
- If Vite/native build errors on Windows: remove `client/node_modules` and `client/package-lock.json`, then `npm install`.

Files to inspect
- `server/index.js`, `server/routes/todos.js`, `server/models/Todo.js`
- `client/src/Todos.jsx`, `client/src/api.js`

That's it — open the client and try adding a Todo. If you want, I can generate a PDF of this page for you to download.
