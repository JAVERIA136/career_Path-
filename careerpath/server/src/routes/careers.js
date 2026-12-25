// careers.js : which URL + method goes to which controller function.
const express = require("express");
const router = express.Router();

const careers = require("../controllers/careers");
const adminKey = require("../middleware/adminKey");
const validate = require("../middleware/validate");
const { careerSchema } = require("../validators/career");

router.get("/", careers.list);                                         // GET    /api/careers
router.get("/:id", careers.getOne);                                    // GET    /api/careers/:id
router.post("/", adminKey, validate(careerSchema), careers.create);    // POST   /api/careers
router.put("/:id", adminKey, validate(careerSchema), careers.update);  // PUT    /api/careers/:id
router.delete("/:id", adminKey, careers.remove);                       // DELETE /api/careers/:id

module.exports = router;
