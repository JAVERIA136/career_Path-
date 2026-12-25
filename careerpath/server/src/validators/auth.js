// auth.js : rules for register and login data.
const Joi = require("joi");

const registerSchema = Joi.object({
  name:     Joi.string().trim().min(2).max(100).required(),
  email:    Joi.string().trim().lowercase().email().max(255).required(),
  password: Joi.string().min(8).max(72).required()   // bcrypt reads at most 72 characters
});

const loginSchema = Joi.object({
  email:    Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required()
});

module.exports = { registerSchema, loginSchema };