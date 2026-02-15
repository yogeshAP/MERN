# MERN Starter (Detailed Setup & Run Guide)

This repository is a minimal MERN (MongoDB, Express, React, Node) starter with a simple Todos CRUD example and Vite-powered React client.

**Project files to review**:
- `server/index.js` — Express server and route mounting ([server/index.js](server/index.js)).
- `server/routes/todos.js` — Todos CRUD API ([server/routes/todos.js](server/routes/todos.js)).
- `server/models/Todo.js` — Mongoose model ([server/models/Todo.js](server/models/Todo.js)).
- `client/src/Todos.jsx` — React UI for CRUD ([client/src/Todos.jsx](client/src/Todos.jsx)).
- `client/src/api.js` — Client API helper ([client/src/api.js](client/src/api.js)).
- `.vscode/tasks.json` — VS Code tasks to run server & client.

Prerequisites
- **Node.js** (LTS, e.g. 18+)
- **npm** (bundled with Node.js)
- **MongoDB** (local service or Docker)
- Git (optional)

1) Initial setup (once)

Open the repository folder and run (optional root step):

```bash
# (optional) install root dev tools
npm install
```

Install server deps and client deps separately (recommended):

```bash
cd server
npm install

cd ../client
npm install
```

2) Environment

Create or edit `server/.env` (example provided at `server/.env.example`). Important variables:

```text
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern_db
SKIP_DB=false    # set true to start server without DB (dev only)
```

3) Start services (development)

- Start server (nodemon watches changes):

```bash
cd server
npm run dev
```

- Start client (Vite dev server):

```bash
cd client
npm run dev
```

- Run both in parallel from project root (if you installed `concurrently`):

```bash
npm run dev
```

VS Code users: use the `Run Full Stack` task in the Command Palette or the Tasks view (uses `.vscode/tasks.json`).

4) MongoDB (options)

- Local install (Windows): install MongoDB Community Server and run `mongod` as a service or start `mongod` from the installation folder. Ensure the port `27017` is open.

- Docker (recommended for isolation):

```bash
docker run -d --name mern-mongo -p 27017:27017 -v mern-data:/data/db mongo:6

# stop / start
docker stop mern-mongo
docker start mern-mongo
```

After starting MongoDB, ensure `MONGO_URI` in `server/.env` points to it (default `mongodb://localhost:27017/mern_db`).

5) Application endpoints (server)

- `GET /api/ping` — simple ping (returns `{ message: "pong" }`).
- `GET /api/health` — server uptime and MongoDB connection state.
- `GET /api/todos` — list todos.
- `POST /api/todos` — create todo; body: `{ "title": "..." }`.
- `GET /api/todos/:id` — read todo.
- `PUT /api/todos/:id` — update todo; body can include `title` and/or `completed`.
- `DELETE /api/todos/:id` — delete todo.

6) Client (React) usage

- Default Vite dev URL: `http://localhost:5173` (Vite may pick a different port; check terminal).
- The Todos UI is available at the root. If you navigate to `/todo`, Vite will serve the same app (client-side routing).

7) Quick smoke-test commands

```powershell
# server health
Invoke-RestMethod http://localhost:5000/api/health | ConvertTo-Json

# list todos
Invoke-RestMethod http://localhost:5000/api/todos | ConvertTo-Json
```

8) Troubleshooting

- Vite or esbuild native binary errors on Windows: remove `node_modules` and `package-lock.json` then reinstall in the `client` folder:

```powershell
cd client
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm install
```

- Port in use: Vite will choose another port if `5173` is taken. To force a port, run `npm run dev -- --port 5174` (from `client`).
- MongoDB connection refused: start MongoDB or update `MONGO_URI`.

9) Production notes

- Build client:

```bash
cd client
npm run build
```

- Serve built client from the server or a static host. Example (serve `client/dist` from Express): copy build into server `public/` and add `express.static` middleware.

10) Next steps / enhancements

- Add request validation (e.g., `express-validator`).
- Add authentication (JWT). 
- Add tests and CI pipeline.

If you want, I can also add a seed script to populate a few sample todos, wire basic auth, or integrate Docker Compose to run the full stack with one command.

11) Run full stack with Docker Compose

Prerequisite: Docker and Docker Compose installed.

From the project root (where `docker-compose.yml` is located):

```bash
docker compose up --build
```

This will build the client and server images, start MongoDB, run the server, and serve the built client via nginx. After the stack is up:

- Client: http://localhost:5173 (mapped to nginx port 80 in the container)
- Server API: http://localhost:5000

To run in detached mode:

```bash
docker compose up -d --build
```

Stop and remove containers:

```bash
docker compose down
```


— End of setup guide

