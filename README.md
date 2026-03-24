# KadeshBarnea Services Ltd - Website

A full stack website prototype for KadeshBarnea Services Ltd with red/blue/black brand styling.

## Features

- Frontend: HTML/CSS/JavaScript with responsive layout
- Backend: Express API
- Route: `/api/company-profile` returns company profile JSON
- Route: `/api/contact` accepts contact form submission (dummy-in-memory)
- Live frontend fetch from backend and user contact form post

## Run

```bash
npm install
npm start            # production mode
npm run dev          # development with nodemon
```

Open http://localhost:3000

Project structure:
- `backend/` - Express API server
- `frontend/` - static website files served by backend

## Endpoints

- `GET /api/company-profile`
- `POST /api/contact` (JSON:
  {
    "name": "...",
    "email": "...",
    "message": "..."
  }
)

## Styling

- Primary palette: red (`#c10d16`), blue (`#0d3a85`), black (`#111114`)
- Modern cards, fluid layout, mobile-first design

## Notes

This scaffold is intentionally simple for easy extension to database, authentication, or CMS later.
