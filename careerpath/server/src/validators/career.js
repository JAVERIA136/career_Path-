// career.js : the rules for incoming career data (Joi). Checked at the edge, before Mongoose sees it.
const Joi = require("joi");

const careerSchema = Joi.object({
  slug:        Joi.string().lowercase().pattern(/^[a-z0-9-]+$/).min(2).max(50).required(),
  name:        Joi.string().trim().min(2).max(100).required(),
  project:     Joi.string().trim().min(2).max(150).required(),
  degreeField: Joi.string().trim().min(2).max(150).required(),
  cert:        Joi.string().trim().min(2).max(200).required(),
  roadmapUrl:  Joi.string().uri({ scheme: ["https"] }).allow("").default(""),
  skills:      Joi.array().items(Joi.string().trim().min(1).max(80)).unique().default([])
});

module.exports = { careerSchema };
