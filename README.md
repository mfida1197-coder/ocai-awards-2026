# OCAI Awards 2026 – Nomination & Management System

This is a web app for running the OCAI Awards 2026. Members of the public register, browse the
award categories and nominate someone (or themselves), then follow the status of their
nominations. The awards team gets an admin area to manage categories, review each nomination,
accept or reject it with remarks, and see the numbers at a glance. Built as a full-stack
assessment project (IdiaOne Round 02, MERN stack). Every name, email and nomination in the seed
data is made up.

**Live demo:** https://ocai-awards-2026.vercel.app (API: https://ocai-awards-server.vercel.app/api).
The demo accounts below work there too.

## Features

**Public portal**

- Register, log in and log out, with validation on the client and on the server
- Award categories loaded from the database, with search and pagination
- Nomination form for yourself or someone else, with a guardian section that appears for ages 8–17
- A confirmation screen showing the generated nomination ID
- My Nominations: ID, award, nominee, date, status and any remarks from the awards team

**Admin portal**

- Dashboard with totals for users and for pending, accepted and rejected nominations, plus the latest nominations
- All nominations in one table with server-side search, status and category filters and pagination
- A detail drawer for each nomination with Accept / Reject and a remarks box
- Award management: create, edit, and turn categories on or off
- User management: a paginated user list, where clicking a user shows the nominations they submitted

**Rules the server enforces**

- At most two distinct award categories per user
- No duplicate nominations (same user, same nominee email, same category)
- Guardian name and contact are required for nominees aged 8–17
- Every nomination gets a unique ID in the form `OCAI-2026-XXXXXX`

## Tech stack

| Layer    | Tools                                                                    |
| -------- | ------------------------------------------------------------------------ |
| Frontend | React 18, React Router 6, Axios, Vite, CSS Modules                       |
| Backend  | Node.js, Express 4, Joi validation, helmet, cors, express-rate-limit     |
| Database | MongoDB with Mongoose 8                                                  |
| Auth     | JWT (`jsonwebtoken`), passwords hashed with bcrypt (`bcryptjs`, cost 10) |
| Testing  | Jest, Supertest, mongodb-memory-server                                   |

## Getting started

### Prerequisites

- Node.js 20 or newer
- A MongoDB database: either a local MongoDB 6+ on `mongodb://127.0.0.1:27017` or a free MongoDB Atlas cluster

### 1. Clone

```bash
git clone https://github.com/mfida1197-coder/ocai-awards-2026.git
cd ocai-awards-2026
```

### 2. Server

```bash
cd server
cp .env.example .env
```

Open `server/.env` and set `JWT_SECRET` to a long random string, for example the output of:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

If you use Atlas, or MongoDB is somewhere other than `127.0.0.1:27017`, change `MONGODB_URI` as
well. Every variable is described in `.env.example`. Then:

```bash
npm install
npm run seed
npm run dev
```

`npm run seed` wipes the three collections and loads the demo data. It refuses to run when
`NODE_ENV=production`. The API listens on `http://localhost:5000/api`.

### 3. Client

In a second terminal, from the repository root:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. The server only accepts requests from the origin in `CLIENT_URL`
(default `http://localhost:5173`). If Vite picks another port, update that value and restart the
server.

For a production build of the client, run `npm run build`. The output goes to `client/dist`.

## Demo accounts

These are created by `npm run seed`:

| Role   | Email                     | Password      |
| ------ | ------------------------- | ------------- |
| Admin  | `admin@ocai.example.com`  | `Admin@2026`  |
| Member | `ayesha@ocai.example.com` | `Member@2026` |
| Member | `daniel@ocai.example.com` | `Member@2026` |
| Member | `mariam@ocai.example.com` | `Member@2026` |
| Member | `lucas@ocai.example.com`  | `Member@2026` |
| Member | `priya@ocai.example.com`  | `Member@2026` |

Ayesha has already nominated in two categories, so her account is a quick way to see the
two-category limit in the UI. Priya has only used one category.

## Business rules

All four rules live in `server/src/services/nomination.service.js`, so they hold no matter which
client calls the API.

1. **Two-category limit:** a user can nominate in at most two distinct award categories. A third one returns `409`. More nominations in a category you've already used are still allowed.
2. **No duplicates:** the same user can't nominate the same nominee email for the same award twice. This returns `409` with a plain message, and a compound unique index backs it up.
3. **Guardian for ages 8–17:** guardian name and contact are required, otherwise the API returns `400`. For older age groups the guardian fields are dropped.
4. **Nomination ID:** every nomination gets a unique `OCAI-2026-XXXXXX` ID, generated with `crypto.randomInt` and protected by a unique index. New nominations always start as `Pending`.

## API endpoints

Base path `/api`. Every response is `{ "success": true, "data": ... }` or
`{ "success": false, "message": "..." }`. Status codes: `400` validation, `401` not logged in,
`403` wrong role, `404` not found, `409` rule conflict.

| Method | Endpoint                            | Access | Purpose                                             |
| ------ | ----------------------------------- | ------ | --------------------------------------------------- |
| POST   | `/api/auth/register`                | Public | Register a user                                     |
| POST   | `/api/auth/login`                   | Public | Log in, returns a JWT                               |
| GET    | `/api/awards`                       | Public | List active award categories (search supported)     |
| POST   | `/api/nominations`                  | User   | Submit a nomination                                 |
| GET    | `/api/nominations/me`               | User   | Current user's nominations                          |
| GET    | `/api/admin/dashboard`              | Admin  | Dashboard statistics                                |
| GET    | `/api/admin/nominations`            | Admin  | All nominations (paginated, searchable, filterable) |
| PATCH  | `/api/admin/nominations/:id/status` | Admin  | Accept or reject, with optional remarks             |
| POST   | `/api/admin/awards`                 | Admin  | Create an award category                            |
| PATCH  | `/api/admin/awards/:id`             | Admin  | Update a category, including activate / deactivate  |
| GET    | `/api/admin/users`                  | Admin  | List users with their nomination counts             |

The first ten are exactly the endpoints named in the brief. I added `GET /api/admin/users` for
the User Management screen.

Every list endpoint takes `page` (default 1), `limit` (default 10, max 100) and `search`, and
returns `{ items, pagination: { page, limit, total, totalPages } }`. Extra filters:

- `GET /api/awards`: `status=active|inactive|all`. Only honoured for an admin token, so everyone else always gets active categories.
- `GET /api/admin/nominations`: `status`, `award` (award id) and `submittedBy` (user id). The user detail panel uses `submittedBy`.

## Database schema

- **User:** `name`, `email` (unique, lowercase), `password` (bcrypt hash, `select: false`), `role` (`user` or `admin`), timestamps.
- **Award:** `title` (unique), `description`, `eligibilityCriteria`, `isActive`, timestamps.
- **Nomination:** `nominationId` (unique), `submittedBy` (User), `award` (Award), `nominateFor` (`self` or `someone`), `nomineeName`, `nomineeEmail`, `nomineePhone`, `socialProfileUrl`, `biography`, `ageGroup` (`8-17`, `18-25`, `26-40`, `41+`), `guardianName` and `guardianContact` (required by the schema when `ageGroup` is `8-17`), `status` (`Pending`, `Accepted`, `Rejected`), `adminRemarks`, timestamps.

Indexes on Nomination: a compound unique index on `{ submittedBy, nomineeEmail, award }`, so the
database itself rejects a duplicate even if two requests race past the service check. There is
also `{ submittedBy, award }` for the distinct-category count behind the two-category limit,
`{ status, createdAt }` for the admin filters, and the unique index on `nominationId`.

## Project structure

```
ocai-awards-2026/
├── docs/          PRD, DESIGN and STRUCTURE specs (PDF)
├── postman/       OCAI-Awards.postman_collection.json
├── server/
│   ├── src/
│   │   ├── index.js         connect to MongoDB, start listening
│   │   ├── app.js           middleware and route mounting only
│   │   ├── config/          env loading and validation, database connection
│   │   ├── routes/          URL → validation → auth → controller
│   │   ├── controllers/     read the request, call a service, send { success, data }
│   │   ├── services/        business rules and database work
│   │   ├── models/          Mongoose schemas, indexes and shared constants
│   │   ├── middlewares/     auth, requireAdmin, validate, rate limiter, error handler
│   │   ├── validations/     Joi schemas, one file per resource
│   │   └── utils/           ApiError, pagination, nomination ID generator, logger
│   ├── seed/                seed script and the fictional demo data
│   └── tests/               Jest + Supertest suites and helpers
└── client/
    └── src/
        ├── api/             one axios instance plus a function per endpoint
        ├── context/         AuthContext (session, login, logout)
        ├── hooks/           useApiRequest, useDebouncedValue and other shared hooks
        ├── components/      shared presentational components (DataTable, Drawer, StatusBadge…)
        ├── features/        auth, awards, nominations, admin: pages and their own components
        ├── routes/          ProtectedRoute and AdminRoute
        └── utils/           formatting helpers and constants
```

On the server a request goes **routes → controllers → services → models**. Routes only wire
things together. Controllers don't know any rules. Services hold every rule and are the only
layer that talks to Mongoose. Models never deal with HTTP. When I need to change a rule, there
is exactly one file to open. The layout follows
[hagopj13/node-express-boilerplate](https://github.com/hagopj13/node-express-boilerplate),
without the parts this project doesn't need: no refresh tokens, Swagger or email.

The client follows [bulletproof-react](https://github.com/alan2207/bulletproof-react): each
feature folder holds its own pages and components, features never import from each other, and
anything shared goes in `components/`, `hooks/` or `api/`. Every HTTP call goes through
`api/client.js`, which attaches the JWT and unwraps the `{ success, data }` envelope.

Security: helmet headers, CORS limited to `CLIENT_URL`, 100 requests per 15 minutes per IP on
`/api/auth/*`, Joi validation (with unknown fields stripped) before every controller, and no
stack traces in responses outside development mode.

## Tests

```bash
cd server
npm test
```

The tests use an in-memory MongoDB (mongodb-memory-server), so they don't need a running
database or a `.env` file. The first run downloads a MongoDB binary, which takes a minute. There
are 50 tests in three files:

- `auth.test.js`: registration, bcrypt hashing, duplicate email, validation errors, login, bad tokens
- `nomination.rules.test.js`: nomination ID format and uniqueness, the two-category limit, duplicate prevention (service and index), the guardian rule, inactive awards, My Nominations
- `admin.access.test.js`: every admin route returns 401 without a token and 403 for a member, plus the dashboard, review, award and user flows as an admin

`npm run lint` runs ESLint in both `server/` and `client/`.

## Postman

The collection is `postman/OCAI-Awards.postman_collection.json`. In Postman, choose **Import**
and pick that file. It has 23 requests covering all 11 endpoints, including the error cases
(duplicate, third category, missing guardian, member hitting an admin route). The scripts save
tokens and IDs into collection variables, so you can run it top to bottom with the Collection
Runner. Seed the database first so the admin login works. `baseUrl` defaults to
`http://localhost:5000/api`; set it to `https://ocai-awards-server.vercel.app/api` to run the
collection against the live API.

## Deployment (Vercel)

Both apps are deployed as two Vercel projects from this repository:

| Project              | Root directory | Preset | Environment variables                                            |
| -------------------- | -------------- | ------ | ---------------------------------------------------------------- |
| `ocai-awards-server` | `server`       | Other  | `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_URL` |
| `ocai-awards-2026`   | `client`       | Vite   | `VITE_API_URL`                                                   |

- `server/api/index.js` is the serverless entry point. It reuses the cached MongoDB connection
  from `config/db.js` and hands the request to the Express app. `server/vercel.json` sends
  every path to it.
- `client/vercel.json` rewrites every path to `index.html`, so links like `/admin` load the app.
- `CLIENT_URL` must be the exact frontend URL with no trailing slash, or CORS blocks the browser.
- Vite bakes `VITE_API_URL` in at build time, so changing it means redeploying the frontend.
- Atlas must allow Vercel's addresses (Network Access → `0.0.0.0/0`), because Vercel functions
  don't have fixed IPs.
