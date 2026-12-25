// app.js : builds the Express app (middleware + routes). server.js starts it.
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const careerRoutes = require("./routes/careers");
const authRoutes = require("./routes/auth");
const progressRoutes = require("./routes/progress");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : true,
  allowedHeaders: ["Content-Type", "Authorization", "x-admin-key"]   // lets the browser send the login token
}));
app.use(morgan("dev"));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(503).json({ status: "error", database: "unreachable" });
  }
});

app.use("/api/careers", careerRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;