# Hotel Room Reservation System

A full-stack hotel reservation app built with React (frontend) and Node.js/Express (backend).

## Project Structure

```
hotel-reservation/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express server entry point
│   │   └── hotelLogic.js     # Room allocation algorithm
│   ├── routes/
│   │   └── reservations.js   # API route handlers
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Controls.js / .module.css
│   │   │   ├── HotelGrid.js / .module.css
│   │   │   ├── StatsRow.js / .module.css
│   │   │   └── StatusBar.js / .module.css
│   │   ├── App.js / App.module.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Hotel Rules

- **97 rooms** across **10 floors**
  - Floors 1–9: 10 rooms each (101–110, 201–210, …)
  - Floor 10: 7 rooms (1001–1007)
- Rooms are numbered **left to right** (closest to lift = lowest number)
- **Travel time**: 1 min/room horizontal, 2 min/floor vertical
- **Booking**: up to 5 rooms; prioritises same floor, then minimum travel time

## Setup & Running

### 1. Backend

```bash
cd backend
npm install
npm start        # runs on http://localhost:5000
# or: npm run dev  (with nodemon for auto-reload)
```

### 2. Frontend

```bash
cd frontend
npm install
npm start        # runs on http://localhost:3000
```

The frontend proxies API calls to `http://localhost:5000` automatically (configured in `package.json`).

## API Endpoints

| Method | Path          | Description                        |
|--------|---------------|------------------------------------|
| GET    | /api/rooms    | Get full hotel state + stats       |
| POST   | /api/book     | Book n rooms `{ count: 1-5 }`      |
| POST   | /api/random   | Generate random occupancy          |
| POST   | /api/reset    | Reset all rooms to free            |
| GET    | /health       | Health check                       |

## Deployment

For deployment (e.g. Railway, Render, Fly.io):

1. Deploy the **backend** as a Node.js service.
2. Set `REACT_APP_API_URL=https://your-backend-url` in the frontend environment.
3. Build the frontend with `npm run build` and serve via any static host (Vercel, Netlify, etc.).
