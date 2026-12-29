// validate.js : a reusable middleware. validate(schema) checks req.body against a Joi schema.
module.exports = schema => (req, res, next) => {
  const { error, value } = schema.validate(req.body || {}, { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(400).json({
      success: false,
      error: "Validation failed.",
      details: error.details.map(d => d.message)
    });
  }
  req.body = value;   // the cleaned data (trimmed, unknown fields removed)
  next();
};

