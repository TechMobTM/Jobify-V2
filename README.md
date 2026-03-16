# Jobify — Full Stack Job Tracker

A complete MERN stack job application tracker with authentication, CRUD operations,
statistics, and a dark professional UI.

---

## Quick Start (3 steps)

### 1. Install all dependencies
```bash
npm run install-dependencies
```

### 2. Configure environment
Copy `.env.temp` → `.env` and fill in:
```env
MONGO_URL=mongodb+srv://<user>:<pass>@cluster.mongodb.net/jobify
JWT_SECRET=pick_any_long_random_string
JWT_LIFETIME=1d
PORT=5000
NODE_ENV=development
```
> Free MongoDB: https://cloud.mongodb.com → create cluster → get connection string

### 3. Run
```bash
npm start
```
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api/v1

---

## Seed Mock Data (optional)
```bash
# First register a user via the app, copy your user _id from MongoDB Atlas, then:
SEED_USER_ID=<your_user_id> node populate.js
```

---

## Project Structure

```
jobify/
│
├── server.js                        # Express entry point
├── package.json                     # Root — backend deps + run scripts
├── .env.temp                        # → rename to .env and fill in values
├── populate.js                      # Seed script (300 sample jobs)
├── mock-data.json                   # Sample job data
│
├── db/
│   └── connect.js                   # Mongoose connection
│
├── models/
│   ├── User.js                      # Schema: name, email, password (hashed), lastName, location
│   └── Job.js                       # Schema: company, position, status, jobType, jobLocation
│
├── controllers/
│   ├── authController.js            # register, login, updateUser
│   └── jobsController.js            # createJob, getAllJobs, getJob, updateJob, deleteJob, showStats
│
├── routes/
│   ├── authRoutes.js                # POST /register, POST /login, PATCH /updateUser
│   └── jobsRoutes.js                # GET|POST /jobs, GET|PATCH|DELETE /jobs/:id, GET /jobs/stats
│
├── middleware/
│   ├── auth.js                      # JWT verification → sets req.user.userId
│   ├── error-handler.js             # Global error handler (validation, cast, duplicate key, JWT)
│   └── not-found.js                 # 404 handler
│
├── errors/
│   └── index.js                     # NotFoundError, BadRequestError, UnAuthenticatedError, UnauthorizedError
│
└── client/                          # React frontend (Create React App)
    ├── package.json                 # Frontend deps (axios, recharts, react-router-dom)
    └── src/
        ├── index.js                 # React entry
        ├── index.css                # CSS variables, reset, animations
        ├── App.js                   # Router + ProtectedRoute
        │
        ├── utils/
        │   └── api.js               # Axios instance + authAPI + jobsAPI helpers
        │
        ├── context/
        │   └── appContext.js        # Global state (useReducer) + all async actions
        │
        ├── components/
        │   ├── shared/
        │   │   ├── SharedLayout.js  # Sidebar + topbar + <Outlet/>
        │   │   ├── Alert.js         # Success/error toast
        │   │   ├── Spinner.js       # Loading spinner
        │   │   ├── StatusBadge.js   # Colored status pill
        │   │   ├── FormRow.js       # Labeled text input
        │   │   └── FormSelect.js    # Styled select dropdown
        │   ├── dashboard/
        │   │   └── StatCard.js      # Metric card with glow accent
        │   └── jobs/
        │       ├── JobCard.js       # Individual job card (edit/delete)
        │       ├── SearchFilters.js # Search + filter + sort bar
        │       └── Pagination.js    # Page navigation
        │
        └── pages/
            ├── AuthPage.js          # Login + Register (animated, tabbed)
            ├── Dashboard.js         # Stats overview + bar chart + donut chart
            ├── AllJobs.js           # Filterable job list grid
            ├── AddJob.js            # Create + edit job form
            ├── Stats.js             # Analytics: funnel, trend, breakdown
            └── Profile.js           # Edit user profile
```

---

## API Reference

All `/api/v1/jobs/*` routes require: `Authorization: Bearer <token>`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST   | `/api/v1/auth/register`   | ✗ | Register new user |
| POST   | `/api/v1/auth/login`      | ✗ | Login → returns JWT |
| PATCH  | `/api/v1/auth/updateUser` | ✓ | Update profile |
| GET    | `/api/v1/jobs`            | ✓ | List jobs (filter/sort/paginate) |
| POST   | `/api/v1/jobs`            | ✓ | Create job |
| GET    | `/api/v1/jobs/stats`      | ✓ | Aggregated stats + monthly chart |
| GET    | `/api/v1/jobs/:id`        | ✓ | Get single job |
| PATCH  | `/api/v1/jobs/:id`        | ✓ | Update job |
| DELETE | `/api/v1/jobs/:id`        | ✓ | Delete job |

### GET /api/v1/jobs — Query Parameters

| Param    | Values                                      | Default  |
|----------|---------------------------------------------|----------|
| `status` | `all`, `pending`, `interview`, `declined`, `offer` | `all` |
| `jobType`| `all`, `full-time`, `part-time`, `remote`, `internship` | `all` |
| `sort`   | `latest`, `oldest`, `a-z`, `z-a`           | `latest` |
| `search` | string (searches position, company, location) | — |
| `page`   | number                                      | `1`      |
| `limit`  | number (max 50)                             | `10`     |

---

## Production Deploy

```bash
npm run setup-production
```

Sets `NODE_ENV=production`. Express will serve the React build from `client/build/`.

**Deploy to:** Render, Railway, Fly.io, Heroku, or any Node.js host.

---

## Bugs Fixed from Original

| # | Bug | Fix |
|---|-----|-----|
| 1 | Users could edit/delete other users' jobs | Added ownership check in update/delete |
| 2 | No input validation on job creation | Added required field checks |
| 3 | Password returned in login response | Strip password before `res.json()` |
| 4 | No rate limiting on auth routes | `express-rate-limit` (10 req/15min) |
| 5 | `/jobs/stats` shadowed by `/jobs/:id` | Moved stats route before `/:id` |
| 6 | JWT not refreshed after profile update | Return new token from `updateUser` |
| 7 | Generic 500 for all errors | Custom error classes with correct status codes |
| 8 | Mongoose cast errors crash app | Caught `CastError` in error handler |
| 9 | Email uniqueness not checked on update | Added email check in `updateUser` |
| 10 | No search across location field | Added `jobLocation` to search `$or` query |
