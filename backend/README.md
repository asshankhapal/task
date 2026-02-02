# Todo Backend (Express + MongoDB)

This folder contains the backend for the Todo app. The server is a small Express application that uses MongoDB (via Mongoose) to store todos. Below are easy-to-follow setup steps, how the server is organized, and example API usage.

Prerequisites
- Node.js (LTS recommended) and `npm` or `yarn` installed
- A MongoDB instance (local or Atlas) and a connection string

Quick setup

1. Open a terminal in the backend folder:

```powershell
cd "C:\Users\akash\Desktop\Coding\react_new\Todo\backend"
```

2. Install dependencies:

```powershell
npm install
# or
yarn
```

3. Create a `.env` file with your MongoDB connection string (example key shown):

```
MONGO_URI=mongodb://127.0.0.1:27017/todo-app
PORT=4000
```

4. Start the server in development mode (uses `nodemon`):

```powershell
npm run dev
# or
yarn dev
```

The server will log a listening port (default `4000`) and the MongoDB connection status.

Available scripts
- `npm run dev` — start with `nodemon` (auto-restart on changes)
- `npm start` — run `node server.js` (production style)

Project layout (high level)
- `server.js` — application bootstrap: middleware, routes, DB connection
- `routes/` — route definitions (e.g. `routes/todos.js`)
- `controllers/` — request handlers (business logic)
- `models/` — Mongoose models (e.g. `Todo` schema)
- `playground-1.mongodb.js` — example/notes for MongoDB usage
- `.env` — environment variables (not committed — add values locally)

How it works (plain language)
- When the server starts it connects to MongoDB using the `MONGO_URI` from `.env`.
- Express receives HTTP requests and routes them to handlers defined under `routes/` and `controllers/`.
- The backend exposes a RESTful API under `/api/todos` for listing, creating, updating and deleting todos.
- Mongoose models define the shape of a todo and provide methods to read/write documents in MongoDB.

Common API endpoints (examples)
- `GET /api/todos` — returns an array of todo objects
- `GET /api/todos/:id` — returns a single todo by id
- `POST /api/todos` — create a todo (body: `{ "title": "Buy milk" }`)
- `PUT /api/todos/:id` — update a todo (body: partial fields)
- `DELETE /api/todos/:id` — delete a todo

Example curl requests

```bash
curl http://localhost:4000/api/todos

curl -X POST http://localhost:4000/api/todos -H "Content-Type: application/json" -d '{"title":"New task"}'

curl -X PUT http://localhost:4000/api/todos/<id> -H "Content-Type: application/json" -d '{"completed":true}'

curl -X DELETE http://localhost:4000/api/todos/<id>
```

CORS and frontend integration
- The frontend fetches `/api/todos` — when developing, the frontend (Vite dev server) and backend may run on different ports. Ensure the backend allows CORS (the project already includes `cors` middleware).
- If you prefer, configure a Vite proxy so the frontend can call `/api/*` directly without CORS. I can add a `vite.config.js` proxy example if you want.

Notes on Git and deployment
- Keep your `.env` out of the repo. Use environment variables on your hosting provider (Heroku, Render, Railway, or similar).
- To push only the backend to a separate repo, add a remote and push from this folder — let me know if you want me to run those commands for you.

Troubleshooting
- `MONGO_URI` connection errors: verify MongoDB is reachable and the URI is correct.
- `EADDRINUSE` (port in use): either stop the other process or change `PORT` in `.env`.

Want me to:
- add a Postman collection or simple `curl` script for testing,
- set up a Vite proxy example in the frontend, or
- initialize a separate git repo for the backend and push it?
# Todo Backend

Express + MongoDB backend for the Todo app.

Quick start:

1. cd backend
2. npm install
3. copy `.env.example` to `.env` and set `MONGO_URI`
4. npm run dev

API endpoints:

- `GET /api/todos` — list todos
- `GET /api/todos/:id` — get a todo
- `POST /api/todos` — create (body: `{ title }`)
- `PUT /api/todos/:id` — update (body: partial todo)
- `DELETE /api/todos/:id` — delete
