Psypher Events – Tier-Based Event Showcase

Welcome to the **Psypher Events** application! This is a fully responsive, tier-based event showcase built using **Next.js**, **Clerk**, **Supabase**, and **Tailwind CSS**.

---

Objective

This app allows authenticated users to view events filtered based on their user tier (Free, Silver, Gold, Platinum). A user can only see events available to their tier and any lower tiers.

---

Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Authentication**: Clerk.dev
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS

---

Features

Authentication

- Clerk integrated for signup/login
- Middleware protection for `/events` route
- User tier stored in Clerk metadata

Event Data (Supabase)

- `events` table with:
  - `id`: UUID (Primary Key)
  - `title`: Text
  - `description`: Text
  - `event_date`: Timestamp
  - `image_url`: Text
  - `tier`: Enum (`free`, `silver`, `gold`, `platinum`)
- At least 2 events per tier

Tier-Based Filtering

- Events are fetched from Supabase
- User sees only events matching or below their tier

Frontend UI

- Tailwind CSS-based clean and responsive layout
- Grid/card display of events with:
  - Title
  - Description
  - Date
  - Tier badge (color-coded)
  - Image

---

Bonus Features

- Loading states
- Error handling
- Live tier update by changing Clerk metadata
- Supabase Row-Level Security (RLS) implemented (if applied)

---

Demo Users

| Tier     | Email                   | Password       |
|----------|-------------------------|----------------|
| Free     | free@demo.com           | Pass@123       |
| Silver   | silver@demo.com         | Pass@123       |
| Gold     | gold@demo.com           | Pass@123       |
| Platinum | platinum@demo.com       | Pass@123       |

---

Setup Instructions

1. **Clone the Repo**
   ```bash
   git clone https://github.com/AkashNaiduBN/PSYPHER-EVENTS.git
   cd PSYPHER-EVENTS

Run the Dev Server

npm run dev

