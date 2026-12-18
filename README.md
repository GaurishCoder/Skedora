# Skedora

**Skedora** is a full-stack task management and productivity application built around a **Dual-Deadline System**. Instead of tracking a single due date, every task enforces two distinct deadlines:

1. **Work Deadline (`workDeadline`)** — When you plan to finish working on the task.
2. **Task Deadline (`taskDeadline`)** — The actual hard cutoff when the task is due.

Automated **Web Push notifications** scheduled via **BullMQ** and **Redis** remind you at both milestones so work gets done ahead of the final deadline.

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4
- **Database & ORM:** PostgreSQL + Prisma (`@prisma/adapter-pg`)
- **Job Queue & Worker:** BullMQ + Redis (`ioredis`), executed with `tsx`
- **Authentication:** HTTP-only JWT cookies (`jose`) & password hashing (`bcryptjs`)
- **Push Notifications:** `web-push` + Service Worker (`public/sw.js`)
- **Validation & Icons:** Zod, Lucide React

---

## Prerequisites

Before setting up the project locally, make sure you have the following installed:

- **Node.js** (v20 or higher recommended) and **npm**
- **PostgreSQL** (running locally or accessible via a connection string)
- **Docker & Docker Compose** *(recommended for running Redis via `docker-compose.yml`)* — or a local/remote **Redis 7+** instance

---

## Step-by-Step Local Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Skedora
```

### 2. Install dependencies

```bash
npm install
```

> **Note:** The `postinstall` script automatically runs `prisma generate`.

### 3. Start Redis

You can start a Redis 7 container using the included `docker-compose.yml`:

```bash
docker compose up -d
```

This starts a container named `skedora-redis` exposed on `localhost:6379`.

*(If you already have Redis running locally or remotely, you can skip this step and point `REDIS_URL` to your instance in Step 6.)*

### 4. Prepare PostgreSQL

Ensure your PostgreSQL server is running and create a database for Skedora (for example, `skedora`):

```sql
CREATE DATABASE skedora;
```

### 5. Generate VAPID Keys (for Web Push Notifications)

Skedora uses the Web Push API to send deadline reminders. Generate a VAPID key pair using the installed `web-push` CLI:

```bash
npx web-push generate-vapid-keys
```

Keep the printed **Public Key** and **Private Key** handy for the next step.

### 6. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
# macOS / Linux
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

Open `.env` and set all required variables. Note that in addition to the three keys in `.env.example`, you **must** also include the two VAPID keys (otherwise the server/worker will throw a `VAPID keys are missing` error):

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/skedora?schema=public"

# Secret key for signing JWT authentication cookies (use a long random string)
JWT_SECRET="replace-with-a-strong-random-secret"

# Redis connection URL (matches docker-compose.yml by default)
REDIS_URL="redis://localhost:6379"

# Web Push VAPID keys generated in Step 5
NEXT_PUBLIC_VAPID_PUBLIC_KEY="your-vapid-public-key"
VAPID_PRIVATE_KEY="your-vapid-private-key"
```

### 7. Generate Prisma Client & Run Database Migrations

Run the Prisma client generator and apply the existing migrations to your PostgreSQL database:

```bash
npm run db:generate
npm run db:migrate
```

*(If deploying or applying migrations non-interactively, you can run `npx prisma migrate deploy` instead of `npm run db:migrate`.)*

---

## Running the Project Locally

To run Skedora with full reminder functionality, start **both** the Next.js web application and the BullMQ reminder worker in separate terminals.

### Terminal 1 — Start the Next.js Web Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Terminal 2 — Start the Reminder Worker

```bash
npm run worker:dev
```

*(Or run `npm run worker` without watch mode.)*

The worker connects to Redis (`task-reminders` queue), monitors scheduled `WORK_DEADLINE` and `TASK_DEADLINE` jobs, verifies task status in PostgreSQL, and dispatches Web Push notifications to subscribed browsers.

### Verifying Everything Works

1. Open [http://localhost:3000](http://localhost:3000) in your browser.
2. Click **Get Started** (`/register`) to create an account, or sign in at `/login`.
3. On `/dashboard`, enable browser notifications when prompted so your browser subscribes via `public/sw.js`.
4. Create a new task at `/dashboard/new` with upcoming `workDeadline` and `taskDeadline` timestamps and confirm the worker logs the scheduled/delivered reminder.

---

## Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `next dev` | Start the Next.js development server |
| `npm run build` | `prisma generate && next build` | Generate Prisma client and build for production |
| `npm run start` | `next start` | Start the production Next.js server |
| `npm run worker` | `tsx src/workers/start-worker.ts` | Start the BullMQ reminder worker |
| `npm run worker:dev` | `tsx watch src/workers/start-worker.ts` | Start the reminder worker in watch mode |
| `npm run lint` | `next lint` | Run ESLint checks |
| `npm run db:generate` | `prisma generate` | Generate the Prisma client into `src/generated/prisma` |
| `npm run db:migrate` | `prisma migrate dev` | Run Prisma database migrations in development |
| `npm run db:studio` | `prisma studio` | Open Prisma Studio to inspect and edit database records |

---

## Project Structure

```text
Skedora/
├── prisma/
│   ├── schema.prisma          # PostgreSQL schema (User, Task, PushSubscription)
│   └── migrations/            # Database migration history
├── public/
│   └── sw.js                  # Service worker for handling Web Push notifications
├── src/
│   ├── app/
│   │   ├── api/               # REST API routes (auth, tasks, push subscribe/test)
│   │   ├── dashboard/         # Authenticated workspace (/dashboard, /new, /[id])
│   │   ├── login/             # Sign-in page
│   │   ├── register/          # Registration page
│   │   └── page.tsx           # Public landing page
│   ├── components/            # UI, layout, task cards, and notification components
│   ├── generated/prisma/      # Generated Prisma Client output
│   ├── lib/
│   │   ├── queue/             # BullMQ queue setup & reminder scheduling helpers
│   │   ├── auth.ts            # JWT creation/verification & cookie utilities
│   │   ├── prisma.ts          # Singleton Prisma client with pg adapter
│   │   ├── redis.ts           # ioredis connection factory
│   │   └── web-push.ts        # VAPID configuration for web-push
│   ├── workers/
│   │   ├── reminder-worker.ts # BullMQ worker processing deadline reminder jobs
│   │   └── start-worker.ts    # Worker entry point (loads .env via @next/env)
│   └── middleware.ts          # Route protection for /dashboard, /login, /register
├── docker-compose.yml         # Local Redis 7 service definition
├── prisma.config.ts           # Prisma configuration reading DATABASE_URL
└── package.json
```

---

## Troubleshooting

- **`VAPID keys are missing` error:** Make sure both `NEXT_PUBLIC_VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY` are set in `.env` (see Step 5 & Step 6).
- **Push notifications not arriving locally:** Ensure `npm run worker:dev` is running, Redis is reachable at `REDIS_URL`, and you have granted notification permission in your browser on `http://localhost:3000` (browsers allow Service Workers and Push APIs on `localhost` without HTTPS).
- **Database connection or Prisma Client errors:** Verify PostgreSQL is running, `DATABASE_URL` in `.env` is valid, and run `npm run db:generate` followed by `npm run db:migrate`.
