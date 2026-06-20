# MERN Task Manager

A full-stack task management application built with the **MERN** stack and TypeScript.

- **MongoDB** — document storage via Mongoose ODM
- **Express** — REST API server
- **React** — single-page client
- **Node.js** — runtime
- **TypeScript** — end to end

## Features

- Create, read, update, and delete tasks
- Mark tasks complete / incomplete
- Filter by status and priority
- Typed API client shared contract between front and back end

## Project structure

```
mern-task-manager/
├── backend/        # Express + Mongoose API (TypeScript)
└── frontend/       # React SPA (TypeScript)
```

## Getting started

### Backend

```bash
cd backend
cp .env.example .env        # set MONGO_URI
npm install
npm run dev                 # starts on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev                 # starts on http://localhost:5173
```

## API

| Method | Route             | Description        |
| ------ | ----------------- | ------------------ |
| GET    | `/api/tasks`      | List all tasks     |
| POST   | `/api/tasks`      | Create a task      |
| GET    | `/api/tasks/:id`  | Get a single task  |
| PUT    | `/api/tasks/:id`  | Update a task      |
| DELETE | `/api/tasks/:id`  | Delete a task      |

## License

MIT
