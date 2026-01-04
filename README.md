# Course Management Application (Backend)

Simple Express API using SQLite (Knex) with authentication (bcrypt + JWT) and Course CRUD.

## Quickstart

1. Install dependencies

```
npm install
```

2. Copy .env

```
cp .env.example .env
```

3. Run migrations

```
npm run migrate
```

4. Start server (dev)

```
npm run dev
```

## Endpoints

- POST /api/auth/register { name, email, password } -> { user, token }
- POST /api/auth/login { email, password } -> { user, token }
- GET /api/courses -> list courses
- POST /api/courses (auth) { name, description, instructor } -> create
- GET /api/course/:id -> get one
- PUT /api/course/:id (auth) -> update
- DELETE /api/course/:id (auth) -> delete

## Notes
- Use `Authorization: Bearer <token>` for protected routes
- Default JWT expiry is 1h, bcrypt saltRounds = 10
- We use Knex migrations located in `/migrations`

## Frontend (client)
There is a minimal Create React App-based frontend in the `client/` folder.

Quickstart (from repository root):

1. Install backend and frontend dependencies:

```
npm install
cd client
npm install
cd ..
```

2. Start backend (in repo root):

```
npm run dev
```

3. Start frontend (in `client/`):

```
cd client
npm install
npm start
```

The frontend will proxy API requests to `http://localhost:5000` using the `proxy` field in `client/package.json`.

## Frontend improvements
- Uses React Bootstrap for a clean responsive UI
- Pages: Register, Login, Courses (create/list), Course details, Course edit
- Client-side validation and friendly messages
- Auth state stored in `AuthContext` and protected routes for editing

