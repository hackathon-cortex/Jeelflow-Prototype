# JeelFlow Unified Platform — Pitch Prototype

An interactive unified corporate, B2C e-commerce, and order-management pitch prototype built for **JeelFlow — R. K. Irrigation Systems Limited** (`https://jeelflow.com/`).

> **Prototype Notice:** All product prices, stock quantities, GST (18% flat), freight thresholds, and seeded customer/order records are **demo data** prepared for management walkthroughs. Production payments (Razorpay keys blank by default) and shipping/SMS integrations are bypassed for demo mode.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Webpack mode for Windows/Prisma compatibility)
- **Language:** TypeScript (strict mode)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React icons, self-hosted `@fontsource/poppins` & `@fontsource/roboto`
- **Database & Seed:** SQLite + Prisma ORM (`prisma/schema.prisma`, `prisma/migrations/`, `prisma/dev.db`)
- **Authentication:** `bcryptjs` password hashing + `jose` HS256 signed `httpOnly` JWT cookie (`jf_session`) + `zod` request validation + server-enforced `requireUser()` / `requireRole()` guards
- **Payment Flow:** Demo payment gateway simulator (`POST /api/payment/create-order` + `POST /api/payment/verify`)

---

## First-Run Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (`.env.local` and `.env`):**
   Copy `.env.example` to `.env.local` (and `.env` for Prisma CLI) and ensure `SESSION_SECRET` is at least 32 characters long (the server will fail fast at boot if `SESSION_SECRET` is missing or too short):
   ```env
   DATABASE_URL="file:./dev.db"
   SESSION_SECRET="replace-with-a-secure-random-string-at-least-32-chars"
   RAZORPAY_KEY_ID=
   RAZORPAY_KEY_SECRET=
   RAZORPAY_WEBHOOK_SECRET=
   ```

3. **Generate Prisma client, apply migrations, and seed demo accounts/orders:**
   > Stop any running `npm run dev` server first on Windows so `query_engine-windows.dll.node` is not locked.
   ```bash
   npm run setup
   ```
   (`setup` runs `prisma generate && prisma migrate deploy && tsx prisma/seed.ts`.)

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Accounts (Seeded Mock Data Only)

- **Customer Portal (`/login` → Customer tab):**
  - Email: `customer@demo.com`
  - Password: `demo123`
  - Customer ID: `JF-C-00001` (Ramesh Patel; plus 5 additional seeded demo customers `JF-C-00002`–`JF-C-00006` and 18 seeded orders)
- **Admin Portal (`/login?portal=admin` → R. K. Irrigation Admin tab):**
  - Email: `admin@rkirrigation.demo`
  - Password: `admin123`
  - Role: `ADMIN` (can view all orders on `/admin/orders` and update statuses `Placed → Confirmed → Dispatched → Delivered`)

---

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```
