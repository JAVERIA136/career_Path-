// progress.js (routes) : URL -> function for skill progress. Every route needs a login.
const express = require("express");
const router = express.Router();

const progress = require("../controllers/progress");
const requireAuth = require("../middleware/requireAuth");
const validate = require("../middleware/validate");
const { statusSchema, syncSchema } = require("../validators/progress");

router.use(requireAuth);                                              // applies to every route below

router.get("/", progress.getAll);                                     // GET js /api/progress
router.put("/:skill", validate(statusSchema), progress.setOne);       // PUT /api/progress/SQL
router.post("/sync", validate(syncSchema), progress.sync);            // POST /api/progress/sync

module.exports = router;