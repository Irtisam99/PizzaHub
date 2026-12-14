# PizzaHub

PizzaHub is a role based pizza ordering and delivery platform. Customers discover local pizza shops and place orders, restaurants publish their menus and handle requests, and admins review content and monitor payments.

## Links

- Live site: https://pizzahub-steel.vercel.app
- Client repository: https://github.com/Irtisam99/PizzaHub
- Server repository: https://github.com/Irtisam99/PizzaHub-Server

## Features

- Email and Google sign in with Better Auth; customer and vendor roles (admins cannot be registered publicly)
- Server side route protection, so reloading a private page keeps you signed in
- Public menu with search, category, location and price filters, plus price sorting
- Item details with image gallery and order form; pay on delivery
- Vendor dashboard: menu management with ImgBB uploads, orders, Stripe Premium subscription
- Customer dashboard: order history, cancellation and status timeline
- Admin dashboard: users, menu review, read only transactions
- Charts on every overview, dark and light mode, responsive layout

## Tech stack

`next`, `react`, `typescript`, `tailwindcss`, `shadcn`, `@base-ui/react`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `motion`, `recharts`, `lucide-react`, `react-icons`

## Run locally

Start the [API server](https://github.com/Irtisam99/PizzaHub-Server) first, then:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create `.env` with these names (never commit it):

```
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
BETTER_AUTH_DB_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_API_BASE_URL=
# optional, defaults to pizzahubdb
DB_NAME=
```

Google OAuth redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google`.

## Challenge requirements

**Search and sorting.** The browse page keeps its filters in the URL and sends them to `GET /api/menu-items?search=&category=&location=&minPrice=&maxPrice=&sort=price_asc|price_desc&page=&limit=`.

**JWT verification.** Better Auth's `jwt` plugin issues a one hour token from `/api/auth/token`. The client sends it as `Authorization: Bearer <token>`. Express verifies the signature against `/api/auth/jwks`, checks issuer, audience and expiry, then loads the user from MongoDB so role and block status are never taken from the client. Missing or invalid tokens get 401; wrong roles and blocked users get 403.

**Optional features.** Dark/light mode and an order status timeline.
