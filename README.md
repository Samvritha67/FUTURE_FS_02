# Mini CRM — Client Lead Management System

A lightweight CRM for tracking leads that come in through a website's contact
form: view them in one dashboard, move them through a pipeline (new →
contacted → converted), leave follow-up notes, and see quick conversion
stats — all behind an admin login.

Built with the **MERN** stack: MongoDB, Express, React (Vite), Node.js.

## Features

- **Secure admin login** — JWT-based auth, no dashboard access without it
- **Lead listing** — name, email, source, status, received date, note count
- **Status pipeline** — new / contacted / converted / lost, with a visual
  pipeline tracker per lead
- **Follow-up notes** — timestamped notes per lead, addable/deletable from a
  detail panel
- **Search & filter** — by name/email/source and by status
- **Simple analytics** — total leads, counts per stage, conversion rate
- **Public intake endpoint** — a real website contact form can POST straight
  into the CRM (`/api/public/contact`), separate from the admin API

## Project structure

```
mini-crm/
├── backend/            Express API + MongoDB models
│   ├── models/          Lead.js, Admin.js
│   ├── routes/          auth.js, leads.js
│   ├── middleware/       auth.js (JWT check)
│   ├── config/db.js      Mongo connection
│   ├── server.js         app entry point
│   └── seed.js           creates the first admin + sample leads
└── frontend/           React (Vite) dashboard
    └── src/
        ├── pages/         Login.jsx, Dashboard.jsx
        ├── components/    LeadTable, LeadDrawer, StatsBar, NewLeadModal, PipelineTrack
        ├── api.js         axios client (attaches the admin token)
        └── AuthContext.jsx
```

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A MongoDB database — either:
  - **Local**: install MongoDB Community Server and run it (`mongod`), or
  - **Cloud**: a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
    (get a connection string from there)

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set:

```
MONGO_URI=mongodb://127.0.0.1:27017/mini-crm     # or your Atlas URI
JWT_SECRET=some_long_random_string
PORT=5000
ADMIN_EMAIL=admin@minicrm.com
ADMIN_PASSWORD=admin123
```

Create the first admin account and a few sample leads:

```bash
npm run seed
```

Start the API:

```bash
npm run dev        # with auto-reload (nodemon)
# or
npm start
```

The API runs at `http://localhost:5000`. Check it's alive:
`http://localhost:5000/api/health`.

## 3. Frontend setup

Open a **second terminal**:

```bash
cd frontend
npm install
cp .env.example .env
```

`frontend/.env` should point at your backend:

```
VITE_API_URL=http://localhost:5000/api
```

Start the dashboard:

```bash
npm run dev
```

Open `http://localhost:5173` and log in with the admin credentials from
your backend `.env` (defaults: `admin@minicrm.com` / `admin123`).

## 4. Using it

- **Dashboard** shows stats, a searchable/filterable lead table, and lets you
  change a lead's status right from the table.
- Click a row to open the **lead detail panel** — see the original message,
  change status, add or delete follow-up notes, or delete the lead.
- **"+ Add lead"** in the top bar lets you add a lead manually (useful for
  leads that came in by phone or email instead of the website form).
- Real leads normally arrive automatically: point your website's contact
  form at `POST /api/public/contact` with `{ name, email, phone, message }`
  and they'll appear in the dashboard with status `new`. No login is needed
  for that endpoint, since site visitors aren't admins.

## API overview

| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | `/api/public/contact` | none | Website contact form → creates a lead |
| POST | `/api/auth/login` | none | Admin login, returns a JWT |
| GET | `/api/leads` | admin | List leads (`?status=`, `?search=`, `?source=`) |
| GET | `/api/leads/stats/summary` | admin | Totals + conversion rate |
| GET | `/api/leads/:id` | admin | Single lead |
| POST | `/api/leads` | admin | Create a lead manually |
| PATCH | `/api/leads/:id` | admin | Update lead fields / status |
| POST | `/api/leads/:id/notes` | admin | Add a follow-up note |
| DELETE | `/api/leads/:id/notes/:noteId` | admin | Remove a note |
| DELETE | `/api/leads/:id` | admin | Delete a lead |

## Notes

- Passwords are hashed with `bcryptjs`; never stored in plain text.
- `createdAt` / `updatedAt` timestamps are automatic via Mongoose, giving
  timestamp tracking on every lead and note for free.
- Both `.env` files are git-ignored — only `.env.example` is committed, so
  secrets never end up in the repository.
