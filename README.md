This is my project

## Database

Apply the schema (safe to run again after an update):

    psql -U postgres -d herdays -f backend/db/schema.sql

## Tests

The tests empty the database they use, so they run only against `herdays_test`.
Create it once, then run them:

    createdb -U postgres herdays_test
    psql -U postgres -d herdays_test -f backend/db/schema.sql
    cd backend
    npm test

Frontend tests (no database needed):

    cd frontend
    npm test

## Run it

    cd backend && npm install && npm run dev
    cd frontend && npm install && npm run dev

Uploads are saved in `backend/uploads/` and are not committed. API tests are in `postman/`.
