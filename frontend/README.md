# AI Career Assistant — Dashboard Frontend

This is the Dashboard module starter for the shared team project. It is built with React, Vite, Tailwind CSS v4, Recharts, Lucide icons and Axios.

## 1. Where to place it

Extract the `ai-career-dashboard` folder. Copy its contents into your existing repository's `frontend/` folder:

```text
ai-career-assistant/
  frontend/
    package.json
    index.html
    vite.config.js
    .env.example
    src/
      App.jsx
      main.jsx
      index.css
      components/
      data/
      services/
```

If your team already has a `frontend` application, do not overwrite it. Compare the files and merge the dashboard components into the existing app.

## 2. Run locally

Open a terminal in `frontend/`:

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, if `cp` does not work:

```powershell
Copy-Item .env.example .env
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 3. Sample data vs real backend

The dashboard currently starts with clearly labelled sample data, so the UI can be developed before the Spring Boot APIs exist.

The frontend expects these proposed Spring Boot endpoints:

| Method | Endpoint | Expected response |
|---|---|---|
| GET | `/api/dashboard/summary` | `{ "fullName":"Thirunesh", "resumeScore":82, "skillsCompleted":12, "interviewsPracticed":8, "profileCompletion":90, "weeklyGoal":5, "weeklyCompleted":3 }` |
| GET | `/api/dashboard/activities` | `[{ "id":1, "title":"...", "detail":"...", "time":"...", "icon":"resume", "tone":"blue" }]` |
| GET | `/api/dashboard/recommendations` | `[{ "id":1, "title":"Spring Boot", "level":"Intermediate", "reason":"...", "progress":45 }]` |
| GET | `/api/dashboard/skill-gap` | `[{ "skill":"Java", "current":72, "target":90 }]` |

These routes and JSON fields are a proposed contract, not existing APIs. Agree them with the Spring Boot teammate. If their API shape differs, update `src/services/dashboardApi.js` or map the response before setting state in `src/App.jsx`.

Set `VITE_API_BASE_URL` in `.env` to the backend URL. `VITE_USE_MOCK_FALLBACK=true` keeps sample data visible when the backend is not ready. Set it to `false` to disable the sample-data fallback.

## 4. Authentication integration

Do not invent a second login system in this dashboard. When the registration teammate provides the JWT flow:
- Read the agreed token from the team's shared auth context/storage.
- Add an Axios request interceptor in `src/services/dashboardApi.js` to attach `Authorization: Bearer <token>`.
- Protect the dashboard route in the shared React Router setup.
- Use the agreed logout function from the shared auth context.

Never put JWT secrets or Gemini API keys in frontend environment variables. A browser-visible `VITE_` variable is public.

## 5. Team integration notes

- This package is the dashboard frontend only. It does not create the Spring Boot backend, PostgreSQL schema, FastAPI service, Gemini integration, or JWT authentication.
- The sidebar's Profile and other module actions are placeholders until your teammates' routes are merged.
- Coordinate the route names, API paths, response shapes, auth token handling and profile field names before integration.
- Avoid committing `.env` or API keys.

## 6. Build check

```bash
npm run build
```

The generated production bundle is in `dist/`.
