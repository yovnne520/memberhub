# MemberHub — Membership and Subscription Platform

A membership platform built with **React 18 + Vite + Tailwind CSS**. Midnight-navy surfaces, warm gold accents, serif display type. It demonstrates the full subscription surface: plan comparison, plan switching with proration, invoice history, account settings, and role-scoped admin views.

**Live demo:** [Open MemberHub](https://analyticspro-dashboard.app.workbuddy.host/membership/index.html?sharecode=TDRTRW74MF)

> The demo is hosted behind an access code, which the link above already includes. Use **Explore dashboard** on the landing page for a one-click tour.

---

## Features

**Landing page**
- Product overview and plan summary
- One-click demo entry, sign-in route

**Authentication (simulated)**
- Email-based sign-in with two seeded roles and plans
- Session persisted in `localStorage` and restored on reload
- Guarded routes — unauthenticated visitors are redirected to `/login`

**Plan comparison**
- Free, Monthly ($19) and Yearly ($190) tiers
- Feature lists per tier, with the yearly plan marked as featured
- Current plan highlighted for the signed-in member

**Plan switching**
- Upgrade from monthly to yearly with prorated credit applied
- Downgrade scheduled for the end of the current period rather than applied immediately
- Plan state reflected across the dashboard and account views

**Billing**
- Invoice history with invoice number, date, amount and plan
- Current plan card with renewal date
- Payment provider intentionally not integrated — the flow is shown, the charge is not taken

**Account settings**
- Profile fields and plan details
- Benefits panel driven by the active tier

**Admin console**
- Member list with plan and role per member
- Access restricted to `role === 'admin'`

**Bilingual UI**
- English and Simplified Chinese, toggled from the header
- Language choice persisted in `localStorage`

---

## Demo accounts

Password is not validated in the demo — any value works.

| Email | Role | Plan |
|---|---|---|
| `alex@demo.com` | member | monthly |
| `jordan@demo.com` | admin | yearly |

Sign in as `alex@demo.com` to try an upgrade from monthly to yearly and watch the prorated credit appear.

---

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 18 — function components and hooks |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 6 (`HashRouter`) |
| Type | Playfair Display for display headings, system sans for UI |
| State | `useState` + `localStorage` |

---

## Project structure

```
.
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src
    ├── main.jsx      # root render + router
    ├── index.css     # Tailwind layers, type scale, colour tokens
    └── App.jsx       # components, routes, seed data, i18n
```

`App.jsx` holds the application: icon set, design tokens (`C`), seeded plans and invoices, the `PlanCard` component, and the four route-level views (`Landing`, `Login`, `Dashboard`, `Admin`).

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # serve the production build
```

Node 18 or newer is recommended.

---

## Notes and scope

- **No backend.** Plans, invoices and session state live in `localStorage`.
- **Authentication is simulated.** No password check, no server session.
- **No payment provider.** Stripe or an equivalent would replace the proration logic at checkout — the credit calculation is implemented, the charge is not.
- **Proration is illustrative.** It follows the standard monthly-to-annual formula but is not reconciled against a real billing ledger.

A production build would move plan and invoice state behind an API, move proration into the payment provider's webhook flow, and treat local state as an optimistic cache only.

---

© 2026 Fen Yin
