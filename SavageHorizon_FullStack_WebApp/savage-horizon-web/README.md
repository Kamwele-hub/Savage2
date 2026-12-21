# Savage Horizon Adventures Limited — Full-Stack Tour & Safari Platform

**Tagline:** *Beyond Every Horizon.*

A complete, production-structured tourism platform built with **Next.js 14 (TypeScript + Tailwind CSS)**, **OpenStreetMap / Leaflet + OSRM road routing**, **Django 5 REST API**, **PostgreSQL 16**, **Redis 7**, **Celery**, and **JWT + TOTP Multi-Factor Authentication (MFA)**.

## Brand Palette Embedded
| Name | Hex | Role |
|---|---|---|
| Savage Forest | `#0E3B2E` | Primary dark, navbar, sidebar, footer |
| Sunset Ember | `#E8651A` | Primary CTAs, booking pill, route line |
| Horizon Gold | `#F6B731` | Highlights, accents, rings |
| Savanna Sand | `#F5E9D2` | Background canvas |
| Kilimanjaro Clay | `#A8421B` | Headings & accents |
| Midnight Bush | `#17201C` | Body typography |

## Key Features
- **Clean Navbar + Slide-Over Sidebar Drawer**: Top bar stays minimal (Brand + Home + **Book a Trip** + Menu), while the animated sidebar gives full navigation across Home, Destinations, Book a Trip, Experiences, About, FAQ, Contact, and the MFA Traveler Portal.
- **12 African Destinations**: Maasai Mara, Amboseli, Tsavo East & West, Nairobi National Park, Mount Kenya, Mount Kilimanjaro, Serengeti, Lake Nakuru, Samburu, Diani Beach, Bwindi Impenetrable Forest, and Victoria Falls — with 36 hotel/lodge tiers.
- **Interactive Trip Calculator (`/book`)**: Choose destination, days, adults/children, season, hotel tier, transport mode, and optional add-ons with instant **USD / KES** totals.
- **Live OpenStreetMap Route Viewer**: Displays the actual driving route from Nairobi to your chosen park via the free OSRM API with road distance (km) and drive time.
- **Graceful Standalone Mode**: The Next.js frontend works smoothly on Vercel/Netlify **even before** the Django API is deployed (saving demo bookings locally until `NEXT_PUBLIC_API_URL` points to your live backend).
- **Full Backend Stack (`backend/`)**: Django 5 + DRF + PostgreSQL models + Redis caching + Celery async confirmation emails + `pyotp` QR-based TOTP MFA endpoints.

## 1. Run Frontend Locally (VS Code)
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Open `http://localhost:3000`.

## 2. Run Full Backend Stack (PostgreSQL + Redis + Django + Celery)
```bash
docker compose up --build
```
- Django API: `http://localhost:8000/api/`
- Django Admin: `http://localhost:8000/admin/`

## 3. Push to GitHub & Deploy
- **GitHub:** `git init && git add . && git commit -m "Initial Savage Horizon platform" && git remote add origin <YOUR_REPO_URL> && git push -u origin main`
- **Frontend (Vercel or Netlify):** Import the repo — `vercel.json` and `netlify.toml` already point to `frontend/`. Set `NEXT_PUBLIC_API_URL` once your backend is live.
- **Backend (Railway / Render / Fly.io):** Deploy `backend/Dockerfile` with managed **PostgreSQL** and **Redis**, plus a second worker service running `celery -A config worker -l info`.

## Note on Backend Endpoints
- `GET /api/destinations/` (Redis-cached)
- `POST /api/bookings/` (PostgreSQL + triggers Celery email task)
- `POST /api/inquiries/` (PostgreSQL + triggers Celery notification)
- `POST /api/auth/register/`, `POST /api/auth/login/`, `POST /api/auth/mfa/setup/`, `POST /api/auth/mfa/enable/`, `POST /api/auth/mfa/disable/`
