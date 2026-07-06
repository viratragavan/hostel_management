# NHM Hostel — Records (React rebuild)

A resident-records app for a college hostel: attendance, outing requests,
complaints, and a kitchen stock register, with three roles (student, warden,
admin).

This is a clean rewrite of the original project. It is a **pure front-end
React app** — there is no server and no database. All data is written to
your browser's `localStorage`, so it persists between visits on the same
browser/device, and resets if you clear site data.

## Why no backend?

The original project had a Flask + MySQL API, but it only powered two of
six features, had plaintext password storage, and a database password
hardcoded in source. For a college/portfolio project, a backend you have to
stand up a MySQL server for is more friction than value — this version is a
single `npm install && npm run dev` away from running, and every feature
actually works.

If you later want a real backend (e.g. for multi-device sync or a proper
submission-grade DB layer), the `store` object in `src/utils/storage.js` is
the only place that talks to localStorage — swapping it for `fetch` calls to
an API is a contained change; the pages themselves don't need to know.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Demo accounts

The app seeds these on first run (shown on the login page too):

| Role    | Username  | Password    |
|---------|-----------|-------------|
| Warden  | warden1   | password123 |
| Admin   | admin1    | password123 |
| Student | student1  | password123 |
| Student | student2  | password123 |
| Student | student3  | password123 |

Wardens and admins can manage all four registers. Students can view/submit
their own attendance, outing requests, complaints, and view (read-only)
store stock.

To start over with a clean slate, open the browser console and run:
```js
localStorage.clear()
```
then reload.

## Project structure

```
src/
  context/AuthContext.jsx   session state (login/logout)
  utils/storage.js          localStorage read/write helpers — the "database"
  data/seedData.js          demo users & stock seeded on first run
  components/               shared UI (Navbar, StatusBadge, StatCard, ...)
  pages/                    one file per route/register
  App.jsx                   routes + role-protected access
```

## Notes on what changed from the original

- Attendance, Complaints, and Outing are now fully functional (previously
  static HTML mockups with no logic behind them).
- Food/stock management was ported from the Flask version's behavior
  (merge stock into existing items by name+unit, reject unit mismatches).
- Login no longer lets you pick a role from a dropdown — your role comes
  from your account record, the way it would with a real backend.
- Removed the unused/duplicate Node+TypeScript backend that wasn't wired
  into anything.
