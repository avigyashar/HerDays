# Running the Postman tests

1. Start the backend (`cd backend`, then `npm run dev`). Its `.env` needs `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
2. In Postman, import both JSON files and choose the **HerDays local** environment.
3. Fill in `userPassword` (8+ characters with a letter and a number), `adminEmail` and `adminPassword`. Don't export or share the filled file.
4. Set Postman's working directory (Settings > General) to this `postman` folder so the upload files are found.
5. Run the whole collection, in order.

Command line, from this folder:

    npx newman run HerDays.postman_collection.json -e HerDays.postman_environment.json --working-dir . --env-var userPassword=YOUR_USER_PASSWORD --env-var adminEmail=YOUR_ADMIN_EMAIL --env-var adminPassword=YOUR_ADMIN_PASSWORD

The run leaves one test user. For a second run, pass a new address with `--env-var userEmail=...`.
