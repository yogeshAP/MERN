# MERN Starter — Getting Started (Beginner-friendly)

This document summarizes what was created and how to run the project locally and with Docker. It's written simply for someone new to this stack.

## What this project is
- A basic MERN application:
  - MongoDB — database
  - Express + Node.js — backend API server
  - React (Vite) — frontend client
- Includes a Todos example with full Create / Read / Update / Delete (CRUD).

## What was installed/created in the workspace
- Server dependencies (installed in `server`):
  - `express`, `mongoose`, `dotenv`, `cors`, `nodemon` (dev)
- Client dependencies (installed in `client`):
  - `react`, `react-dom`, `vite` (and related dev packages)
- Dev helper (root): `concurrently` (optional for running both)

Files created (important ones):
- `server/index.js` — server entry and route mounting
- `server/routes/todos.js` — Todos CRUD API
- `server/models/Todo.js` — Mongoose model for todos
- `server/.env` and `server/.env.example` — environment variables
- `client/src/main.jsx`, `client/src/App.jsx` — React entry and app
- `client/src/Todos.jsx` — Todos UI (add/edit/delete/toggle)
- `client/src/api.js` — helper functions calling the API
- `docker-compose.yml`, `server/Dockerfile`, `client/Dockerfile` — Docker support
- `.vscode/tasks.json` — tasks to run server and client from VS Code
- `README.md` and this `docs/GETTING_STARTED.md`

## Technologies & languages used
- JavaScript (ES modules) for both server and client
- Node.js and npm
- Express (server), Mongoose (Mongo ODM)
- React (client) + Vite (dev server / bundler)
- MongoDB as the database
- Docker & Docker Compose (optional containers, nginx used to serve built client)

## Environment variables (`server/.env`)
- `PORT` — server port (default 5000)
- `MONGO_URI` — MongoDB connection string
- `SKIP_DB` — set `true` to run server without connecting to MongoDB (dev only)

Example (`server/.env`):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern_db
SKIP_DB=false
```

## How to run the project (development)
1. Install dependencies (run in two separate folders):
```bash
# server
cd C:/MERN/server
npm install

# client
cd ../client
npm install
```

2. Start MongoDB
- Option A (local): make sure your MongoDB service is running.
- Option B (Docker):
```bash
docker run -d --name mern-mongo -p 27017:27017 -v mern-data:/data/db mongo:6
```

3. Start the server (nodemon watches files):
```bash
cd C:/MERN/server
npm run dev
```

4. Start the client (Vite dev server):
```bash
cd C:/MERN/client
npm run dev
```

5. Open the client URL printed by Vite (e.g., `http://localhost:5173` or `http://localhost:5174`). The Todos UI is available at the root.

Notes:
- If `SKIP_DB=true` in `server/.env` the server will not connect to MongoDB (useful for quick API checks).
- Health check endpoint: `GET http://localhost:5000/api/health`

## How to run the full stack with Docker Compose
(Requires Docker and Docker Compose)

From the project root (`C:/MERN`):
```bash
docker compose up --build
```
- Client will be served by nginx at: `http://localhost:5173`
- API server at: `http://localhost:5000`

Stop and remove containers:
```bash
docker compose down
```

## API endpoints (quick)
- `GET /api/ping` — returns `{ message: "pong" }`
- `GET /api/health` — returns API uptime and DB connection state
- `GET /api/todos` — list todos
- `POST /api/todos` — create todo (body: `{ "title": "..." }`)
- `GET /api/todos/:id` — get one todo
- `PUT /api/todos/:id` — update todo (body: `{ title?, completed? }`)
- `DELETE /api/todos/:id` — delete todo

## Troubleshooting (common issues)
- Vite or esbuild native errors on Windows: delete `client/node_modules` and `client/package-lock.json`, then re-run `npm install` in `client`.
- Port conflicts: Vite will choose another port automatically if `5173` is busy; check the terminal output.
- MongoDB connection refused: ensure MongoDB is running and `MONGO_URI` is correct.

## Next steps you might want
- Add a seed script to create sample todos automatically.
- Add authentication (JWT) for protected endpoints.
- Add request validation and error handling.
- Add tests and CI config, or a `Makefile` / npm scripts to simplify commands.

---

File references:
- Server entry: `server/index.js`
- Todos API: `server/routes/todos.js`
- Client UI: `client/src/Todos.jsx`

If you want, I can also create a one-click seed script or add Windows/macOS quick run commands at the top of this doc.
