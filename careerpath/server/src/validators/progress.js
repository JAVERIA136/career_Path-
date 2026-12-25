// progress.js : rules for saving skill progress.
const Joi = require("joi");

const STATUS = Joi.string().valid("todo", "learning", "done").required();

const statusSchema = Joi.object({
  status: STATUS
});

// Used when a guest signs up: { "statuses": { "SQL": "done", "CSS": "learning" } }
const syncSchema = Joi.object({
  statuses: Joi.object().pattern(
    Joi.string().trim().min(1).max(80),
    Joi.string().valid("todo", "learning", "done")
  ).required()
});

module.exports = { statusSchema, syncSchema };