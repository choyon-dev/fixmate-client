# FixMate — Frontend Client

Production-grade Next.js App Router client application for the FixMate repair marketplace, built with React 19, Tailwind CSS v4, and Turbopack.

* **Live Deployment**: `https://fixmatelive.netlify.app`
* **Production API**: `https://fixmate-server-rv88.onrender.com/api`

### Test Accounts
* **Admin**: `admin@fixmate.io` / `Admin@123456`
* **Technician**: `tech.rahim@fixmate.io` / `Tech@123456`
* **Customer**: `customer@fixmate.io` / `Cust@123456`

---

## Preview

![FixMate Homepage Hero Preview](./public/fixmatepreview.png)

---

## 1. Architecture & Routing Directory

```
client/src/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/page.tsx          # Sign-in form with demo account quick-fill
│   │   └── sign-up/page.tsx          # Role selection (Customer / Technician) registration
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx        # Proxy gateway routing users to their assigned role dashboard
│   │   ├── dashboard/profile/        # Profile settings, avatar upload, and session security sign-out
│   │   ├── dashboard/customer/       # Customer overview, bookings tracker, and payments history
│   │   ├── dashboard/technician/     # Technician overview, service management, and job requests pipeline
│   │   └── dashboard/admin/          # Admin overview, user directory, moderation, bookings, transactions
│   ├── payment/
│   │   ├── success/page.tsx          # Stripe checkout return handler and invoice retrieval
│   │   └── cancel/page.tsx           # Cancelled checkout resolution view
│   ├── services/
│   │   ├── page.tsx                  # Dynamic services catalog with multi-filter sidebar & search
│   │   └── [id]/page.tsx             # Service details, technician credentials, reviews, repair booking modal
│   ├── layout.tsx                    # Root layout with theme provider and Sonner toaster
│   ├── not-found.tsx                 # Custom 404 recovery view
│   └── page.tsx                      # Homepage with editorial hero, featured services, and trust pillars
├── components/
│   ├── admin/                        # Admin moderation dialogs and role adjustment modals
│   ├── dashboard/                    # Metric cards, booking cards, and zero-CLS skeleton loaders
│   ├── layout/                       # Navbar, footer, dashboard shell, sidebar, and topbar
│   ├── services/                     # Service cards, filter controls, and review submission forms
│   └── ui/                           # Primitive components (Button, Input, Select, Badge, Table, Modal)
├── context/
│   ├── AuthContext.tsx               # Client authentication state, token storage, and user profile sync
│   └── ThemeContext.tsx              # Persistent dark/light theme engine
├── lib/
│   ├── api.ts                        # Typed REST API client and ImgBB upload helper
│   ├── utils.ts                      # Formatting utilities (currency, dates, tailwind merge)
│   └── variants.ts                   # Class variance authority token definitions
└── proxy.ts                          # Next.js server-side route protection proxy
```

---

## 2. Key Dependencies & NPM Packages

* `next`: Next.js 16.4.6 with Turbopack App Router.
* `react` & `react-dom`: React 19.
* `tailwindcss` & `@tailwindcss/postcss`: Tailwind CSS v4 styling engine.
* `lucide-react`: Lightweight SVG icon system.
* `sonner`: Toast notification manager.
* `class-variance-authority`: Component variant design token utility.
* `clsx` & `tailwind-merge`: Conditional class composition.

---

## 3. Running Locally

```bash
npm install
npm run dev
```

Run type checks and production compilation:
```bash
npm run build
```

### Environment

| Variable | Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_API_URL` | The API base, for example `https://your-api.example.com/api`. Server rendering calls it directly, and the browser reaches it through the `/api` rewrite in `next.config.ts`, so the session cookie stays on the site's own domain. |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB key for photo uploads. Uploads are disabled when it is missing. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key. |

The session lives only in the HttpOnly `token` cookie set by the API. The client never stores the token.

### Smoke tests

With the client and API running, and the seeded test accounts available:

```bash
npm run test:smoke
```

The suite signs in as every role, opens every dashboard page, checks role guards, sign out, the services list, filters, details and real 404s. It uses the installed Chrome; set `SMOKE_BASE_URL` to test another address.
