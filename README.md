# Lumi — AI Receptionist Onboarding

Premium onboarding and checkout flow for **Lumi**, an AI Receptionist SaaS at **£147/month**.

## Flow

1. **Landing** — Buy Now (£147/mo)
2. **Checkout** — Stripe-style payment (simulated)
3. **Instant login** — Session saved after payment
4. **4-step setup** — Company → Phone → Greeting → Google Calendar
5. **Success** — "You're live!"
6. **Dashboard** — Placeholder with sign out

## Quick start

```bash
cd lumi-onboarding
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Light / dark mode (top-right toggle)
- React hooks + Context (no external state libs)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server |