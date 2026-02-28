# VendorGrowth AI - SaaS Revenue & Retention Platform

Enterprise-focused SaaS web application for restaurants, retail chains, and service providers doing $100k+ monthly revenue.

## What this build includes

- **AI Vendor Dashboard**: revenue analytics, CLV, churn detection, top products/services, and predictive revenue forecast.
- **Customer Intelligence**: high-value, at-risk, and inactive segmentation with AI re-engagement actions.
- **Automated Campaigns**: trigger-based campaign templates (30-day inactivity, upsell, smart discounting).
- **ROI Tracking**: campaign-level revenue generated and ROI multiple.
- **Integrations Module**: POS + Stripe + CRM integration placeholders.
- **Multi-tenant Access**: token payload includes `tenantId`; APIs are tenant-scoped.
- **Authentication**: signed bearer token (JWT-like HMAC).
- **Admin Panel**: subscription monitoring and portfolio MRR view.
- **Pricing/Billing**: 14-day free trial + **$5,000/mo Premium Growth** tier, Stripe-ready flag via env.

## Demo Accounts

- Vendor owner: `owner@northstar-vendors.com`
- Platform admin: `admin@vendorgrowth.ai`
- Password: `Growth2026!`

## API Routes

- `POST /api/auth/login` - authenticate and issue signed token.
- `GET /api/dashboard` - tenant dashboard data.
- `GET /api/campaigns` - campaign templates.
- `GET /api/subscription` - billing plan metadata.
- `GET /api/admin/vendors` - admin-only multi-tenant subscription data.

## Tech Stack

- **Frontend**: Next.js + React (App Router)
- **Backend**: Next.js Route Handlers (Node runtime)
- **Database Layer**: structured for PostgreSQL-backed multi-tenant models (demo uses seeded service layer)
- **Auth**: signed token strategy (HMAC)

## Local Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

- `JWT_SECRET` - signing secret for auth tokens.
- `DATABASE_URL` - Postgres connection string (when wiring real DB).
- `STRIPE_SECRET_KEY` - enables live Stripe billing flag in subscription API.
