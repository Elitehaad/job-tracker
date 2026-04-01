# Job Tracker

A full-stack web application to track your job applications through every stage of the hiring process — from applied to offer.

## Features

- Add, edit, and delete job applications
- Track status: Applied → Phone Screen → Interview → Offer / Rejected
- Dashboard with stats per status
- Search and filter applications
- JWT authentication (register / login)
- E2E tests with Cypress

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Query, Zustand |
| Backend | Node.js, Express, Prisma ORM |
| Database | PostgreSQL (Docker) |
| Testing | Cypress (E2E) |

## Project Structure

```
job-tracker/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma     # Database models (User, Application)
│   │   └── seed.js           # Demo data
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js       # JWT auth middleware
│   │   └── routes/
│   │       ├── auth.js       # POST /login, /register
│   │       └── applications.js # CRUD + stats endpoints
│   └── .env.example
├── frontend/
│   └── src/
│       ├── components/       # Layout, StatusBadge, ApplicationForm
│       ├── pages/            # Login, Register, Dashboard, Applications
│       ├── services/api.js   # Axios API client
│       └── store/authStore.js # Zustand auth state
├── cypress/
│   ├── e2e/
│   │   ├── auth.cy.js        # Login / register tests
│   │   ├── applications.cy.js # CRUD, search, filter tests
│   │   └── dashboard.cy.js   # Stats and navigation tests
│   └── support/
│       └── commands.js       # Custom commands (loginByApi, fillApplicationForm)
└── docker-compose.yml        # PostgreSQL database
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/job-tracker.git
cd job-tracker
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` if needed (default values work with Docker).

### 4. Start the database

```bash
docker compose up -d
```

### 5. Run database migrations and seed

```bash
cd backend
npx prisma migrate dev --name init
node prisma/seed.js
cd ..
```

### 6. Start the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

**Demo account:**
- Email: `demo@example.com`
- Password: `password123`

## Running Tests

Make sure the app is running first (`npm run dev`), then:

```bash
# Open Cypress interactive UI
npx cypress open

# Run all tests headlessly (CI mode)
npx cypress run
```

## API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Create account | No |
| POST | /api/auth/login | Login | No |
| GET | /api/applications | List applications | Yes |
| GET | /api/applications/stats | Stats by status | Yes |
| POST | /api/applications | Create application | Yes |
| PATCH | /api/applications/:id | Update application | Yes |
| DELETE | /api/applications/:id | Delete application | Yes |

## Roadmap

- [ ] Email reminders for stale applications
- [ ] Resume version tracker per application
- [ ] Calendar view
- [ ] Charts and analytics
- [ ] Export to CSV
