# Quốc Sách Driver — Tourism Booking Website

Production-ready Next.js App Router project for private driver booking in Da Nang, Hue, and Hoi An.

## Stack
- Next.js 14 + React 18 + TypeScript
- TailwindCSS
- API routes in `app/api/bookings`
- Supabase persistence (with in-memory fallback)
- Google Maps markers with info windows

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file and configure keys:
   ```bash
   cp .env.example .env.local
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## Supabase table
Create table `bookings`:

```sql
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  customer_email text,
  customer_phone text,
  start_date date not null,
  end_date date not null,
  people int not null,
  location_ids text[] not null,
  itinerary jsonb not null,
  estimated_price numeric not null,
  price_breakdown jsonb not null
);
```

## Features
- Multi-language UI (EN/VI/KO)
- Destination cards + gallery + reviews
- Google map markers for attractions
- Booking engine with transparent pricing breakdown
- Custom itinerary timeline builder
- Admin page for viewing bookings
