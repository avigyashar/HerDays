# HerDays

## Run it
1. In `backend/.env` add `JWT_SECRET=` followed by a long random string (keep `PORT=8000`).
2. Create the tables: `psql -U <user> -d <database> -f backend/db/schema.sql`
3. `cd backend && npm install && npm run dev`
4. In a second terminal: `cd frontend && npm install && npm run dev`, then open http://localhost:5173
