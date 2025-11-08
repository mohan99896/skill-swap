# SkillSwap (fullstack demo)

## Structure
- server/ (Node + Express + MongoDB + Socket.IO)
- client/ (React + Vite + Tailwind)

## Quick start (local)
1. Start MongoDB (local or Atlas)
2. Backend:
   cd server
   cp .env.example .env   # fill MONGO_URI and JWT_SECRET
   npm install
   npm run dev
3. Frontend:
   cd client
   npm install
   npm run dev

Vite will serve the client (default port 5173). Backend default port 5000.

## Deploy
- Push to GitHub.
- Deploy server on Render/Railway/Heroku (set MONGO_URI & JWT_SECRET).
- Deploy client on Netlify/Vercel (set VITE_API_URL to https://your-backend/api and VITE_SOCKET_URL to ws://your-backend).
