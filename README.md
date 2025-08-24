# 🎟️ Event Booking System (Full‑Stack)

## 🚀 Features (Implemented)

- Browse events and view event details (date, venue, seat map)
- Single document writes to ensure atomicity while booking
- Real‑time seat availability with hold/reserve logic to avoid double‑booking

***

## 🧱 Architecture

| Layer     | Stack/Details |
|-----------|---------------|
| Client | React + React Router + Tailwind CSS + Axios |
| Server | Node.js + Express |
| Database | MongoDB (Mongoose) with versioned documents for seat concurrency |

***

## 🛡️ Concurrency & Integrity

- Optimistic concurrency on Seat documents (Mongoose versioning)
- Unique/guarded updates to prevent selling a seat twice
- Background jobs to release expired holds and mark stale orders as expired

***

## 📦 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Environment

server/.env
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ticketbooking
JWT_SECRET=your-secret
```

client/.env
```
VITE_API_BASE=http://localhost:5000
```

### Run Locally

```bash
# Install
cd server && npm install
cd ../client && npm install

# Seed sample data
cd server && npm run seed

# Run development servers
# in /server
npm run dev
# in /client
npm run dev
```

App URL (dev): http://localhost:5173


## 🛠️ Scripts

Client
- npm run dev
- npm run build
- npm run preview
- npm run lint

Server
- npm run dev
- npm start
- npm run seed
- npm test
- npm run lint

***

## 🗺️ Roadmap (Post‑MVP)

- Waitlist for sold‑out events
- Better accessibility for seat map
- Admin tooling for bulk uploads and layout editors
- Payment Integrations (Stripe)

***
