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
