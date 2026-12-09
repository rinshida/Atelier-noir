# API reference

Base URL in development: `http://localhost:5000/api` (the frontend calls `/api/...`, forwarded by Vite).
Every response is JSON: `{ "success": true, "data": ... }` or `{ "success": false, "error": { "message": "...", "details": { field: [messages] } } }`.

| Method and path | Purpose | Notes |
|---|---|---|
| GET `/api/health` | Server and database status | |
| GET `/api/projects` | All projects, newest first | Optional `?category=Residential` (Residential, Commercial, Hospitality, Interior) |
| GET `/api/projects/featured` | Up to 6 featured projects | |
| GET `/api/projects/:slug` | One project | 404 if the slug does not exist |
| POST `/api/contact` | Save a contact message | Body: `name`, `email`, `subject`, `message`, optional `phone`. 5 requests per 15 minutes per IP. Hidden `website` field is a bot trap. Returns 201 |

Status codes: 400 invalid data (with per-field `details`), 404 not found, 413 body too large, 429 too many requests, 500 server error.

## Data
Project: `title, slug, category, description, location, year, coverImage, gallery, featured, createdAt`.
Message: `name, email, phone, subject, message, createdAt`.
`coverImage` and `gallery` hold paths relative to `frontend/src/assets/images/`.

## Seeding and reading messages
`npm run seed` adds or updates the dummy projects (it never deletes anything). Contact messages are stored in the `messages` collection. View them in MongoDB Compass or Atlas (Browse Collections).
There is no admin panel and no email notification in this phase.
