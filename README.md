# News Feed (React + MongoDB)

A small news-feed style app: post a status, then post comments on it. Originally built with Create React App + Express; the stack has since been modernized.

## Tech stack

| Layer    | Technology                                                             |
| -------- | ----------------------------------------------------------------------- |
| Frontend | React 18, TypeScript, Vite                                              |
| Backend  | Hono, TypeScript, run via [`tsx`](https://github.com/privatenumber/tsx)  |
| Database | MongoDB, accessed through Mongoose                                      |
| Database (local) | Docker Compose (`mongo:4.4`)                                    |

## Project structure

```
.
├── index.ts                 # Hono server entry point
├── backend/
│   └── model/                # Mongoose schemas/models (Status, Comments)
├── src/                      # React app (Vite)
│   ├── main.tsx
│   ├── App.tsx
│   ├── types.ts
│   └── components/
├── public/                   # Static assets served as-is by Vite
├── docker-compose.yml        # Local MongoDB container
├── vite.config.ts
├── tsconfig.app.json          # TS config for src/ (frontend)
├── tsconfig.node.json         # TS config for vite.config.ts
└── tsconfig.server.json       # TS config for index.ts + backend/ (type-check only)
```

## Prerequisites

- Node.js 18+ and Yarn
- Docker (to run MongoDB locally), or your own MongoDB instance listening on `mongodb://localhost:27017/newsfeed`

## Getting started

1. Install dependencies:

   ```sh
   yarn install
   ```

2. Start MongoDB (via Docker):

   ```sh
   yarn db:up
   ```

3. Run the backend and frontend together:

   ```sh
   yarn dev:all
   ```

   - Frontend (Vite): http://localhost:5173
   - Backend (Hono): http://localhost:4000

   The Vite dev server proxies `/status` and `/Comments` requests to the backend (see `vite.config.ts`), so the app works out of the box from `http://localhost:5173`.

## Available scripts

| Script                 | Description                                                             |
| ----------------------- | ------------------------------------------------------------------------ |
| `yarn dev`              | Start the Vite dev server (frontend only)                               |
| `yarn server`           | Start the Hono backend with `tsx watch` (backend only)                  |
| `yarn dev:all`          | Run backend + frontend together, with labeled/colored log output        |
| `yarn build`            | Type-check and build the frontend for production (output in `dist/`)    |
| `yarn preview`          | Preview the production frontend build locally                           |
| `yarn server:typecheck` | Type-check the backend (`index.ts` + `backend/`) without emitting files |
| `yarn db:up`            | Start the MongoDB container (Docker Compose)                            |
| `yarn db:down`          | Stop and remove the MongoDB container                                   |
| `yarn db:logs`          | Tail logs from the MongoDB container                                    |

## API

The backend exposes two endpoints consumed by the frontend:

- `POST /status` — create a new status (`{ author, title, content }`)
- `POST /Comments` — add a comment to a status (`{ statusAuthor, comment }`)

## Configuration

- MongoDB connection string is currently hardcoded in `index.ts` as `mongodb://localhost:27017/newsfeed`.
- Backend port defaults to `4000`, overridable with the `PORT` environment variable.
