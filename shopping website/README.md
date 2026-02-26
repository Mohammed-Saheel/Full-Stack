# Nawrang Bakery

Monorepo scaffold for Nawrang Bakery full-stack app.

Structure:

- `backend/` - Express + Mongoose API
- `frontend/` - React app (Vite)

Quick start (you need Node.js and MongoDB or Atlas):

1. Start MongoDB locally or provide `MONGO_URI`.
2. Backend:

```
cd backend
npm install
npm run dev
```

3. Frontend:

```
cd frontend
npm install
npm run dev
```

Frontend communicates with backend at `http://localhost:5000/api` by default.
