# utsav · Belagavi Local Events & Festival Hub

A responsive React + Vite community platform for discovering Belagavi festivals, traditional processions, college fests, jatras, cultural performances, crowd zones, and event schedules — powered by Supabase.

## Features

- **Belagavi Event Directory**: Filter by category (`Traditional Processions`, `Public Festivals`, `College Fests`, `Local Fairs & Jatras`, `Cultural & Music`, `Heritage & Food`), neighborhood, and live timing status.
- **Interactive Crowd Zones Map**: Explore 7 key Belagavi gathering hubs (Tilakwadi, Shahapur & Kapileshwar, Belagavi Fort & Camp, Udyambag, Nehru Nagar, Suvarna Vidhana Soudha, Rajhansgad) with crowd density, parking advisories, and transit tips.
- **Schedule & Procession Routes**: Day-by-day timetable, procession passing ETAs, GPS coordinates, and `.ics` calendar export.
- **Media Gallery & Highlight Reels**: Photo stories and interactive chaptered reel previews.
- **Visit Planner**: Bookmark events and store personal arrival notes locally.
- **Supabase Backend**:
  - `public.events` stores curated listings and community-submitted events (`Post Event` modal).
  - `public.inquiries` stores visitor, vendor stall, volunteer, and schedule-update inquiries (`Inquiries` form) with write-only public RLS to protect personal contact details.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Supabase project URL and publishable key:
   ```bash
   cp .env.example .env
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
