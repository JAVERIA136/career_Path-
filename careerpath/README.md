# CareerPath

Personalized career roadmap platform for students.

## Folders

- `client/`  the website (index.html, style.css, script.js). Open index.html with Live Server.
- `server/`  the API (Node.js + Express + MongoDB with Mongoose).
- `docs/viva/`  explanations of the code for the viva.

## Run the server

1. Open a terminal in the `server` folder.
2. `npm install`
3. Copy `.env.example` to `.env` and fill in MONGODB_URI and ADMIN_API_KEY.
4. `npm run seed`  (loads the 3 starting careers)
5. `npm run dev`   (API at http://localhost:3000, try /api/health and /api/careers)

Never upload the `.env` file to GitHub.
