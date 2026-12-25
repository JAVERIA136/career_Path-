// auth.js (routes) : URL -> function for the login system.
const express = require("express");
const router = express.Router();

const auth = require("../controllers/auth");
const requireAuth = require("../middleware/requireAuth");
const validate = require("../middleware/validate");
const { registerSchema, loginSchema } = require("../validators/auth");

router.post("/register", validate(registerSchema), auth.register);   // POST /api/auth/register
router.post("/login", validate(loginSchema), auth.login);            // POST /api/auth/login
router.get("/me", requireAuth, auth.me);                             // GET  /api/auth/me

module.exports = router;