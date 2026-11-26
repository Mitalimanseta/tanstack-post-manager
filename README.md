# TanStack CRUD

A React app for creating, viewing, editing, and deleting posts. TanStack Query manages API data, and the dashboard includes numbered pagination with first- and last-page shortcuts.

## Features

- Create and edit posts with required-field validation
- Browse posts in a paginated feed
- Delete posts
- Show toast notifications after successful saves and updates
- Refresh cached post data after mutations

## Tech stack

- React and Vite
- TanStack Query
- Axios
- React Hook Form
- Tailwind CSS
- React Hot Toast

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm

### Install and configure

```powershell
npm install
Copy-Item .env.example .env
```

Set the API base URL in `.env`:

```env
VITE_API_BASE_URL=https://your-api.example.com/api/
```

The API should support `GET /post`, `POST /post`, `PUT /post/:id`, and `DELETE /post/:id`. The `.env` file is ignored by Git; keep `.env.example` updated when adding required environment variables.

### Run locally

```powershell
npm run dev
```

Vite prints the local development URL in the terminal.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  componants/   Dashboard, post form, post cards, and navbar
  hooks/        TanStack Query hooks for post operations
  services/     Axios client and API requests
```
