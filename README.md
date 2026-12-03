# Personal Portfolio — Full-stack Internship Task

Responsive portfolio made with HTML, CSS, JavaScript, Node.js, Express and SQLite.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP and open this folder in VS Code.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Optionally copy `.env.example` to `.env` and set `PORT=3000`.
5. Run `npm start`.
6. Visit http://localhost:3000.

## API
- `GET /api/health` — server health check
- `GET /api/projects` — list projects
- `POST /api/projects` — add a project (JSON: title, description, technologies, optional link)
- `DELETE /api/projects/:id` — delete a project

The SQLite database is created automatically in `data/portfolio.db`; two sample projects are seeded on first run.

## Customize before submission
Edit `public/index.html` to update your details, skills, location and email. Replace sample project descriptions with projects you have actually built. Add GitHub/LinkedIn links if desired.

## Deployment
Deploy to a Node.js host such as Render or Railway. SQLite needs persistent disk storage; for an ephemeral host, migrate to managed PostgreSQL. Static-only hosting such as Netlify cannot run this Express server by itself.

## Security note
The demo add/delete form has no authentication. Do not expose project-management endpoints publicly without adding authentication and authorization.
