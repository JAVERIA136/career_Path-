// server.js : connects to the database, then starts the server. Run with: npm run dev
require("dotenv").config();            // load server/.env into process.env (must be first)

const mongoose = require("mongoose");
const app = require("./app");
const connectDB = require("./db");

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    const server = app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));

    // Close everything cleanly when the server is stopped (Ctrl + C or a hosting restart).
    const shutdown = () => server.close(() => mongoose.disconnect().then(() => process.exit(0)));
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  })
  .catch(err => {
    console.error("Database connection FAILED:", err.message, "\nCheck MONGODB_URI in server/.env");
    process.exit(1);
  });
