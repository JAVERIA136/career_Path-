// errorHandler.js : unknown routes and all errors answer in JSON.
function notFound(req, res) {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Four parameters (err, req, res, next) tell Express this is the error handler.
function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, error: "Request body contains invalid JSON." });
  }
  // Mongoose errors
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      error: "Validation failed.",
      details: Object.values(err.errors).map(e => e.message)
    });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, error: `Invalid value for ${err.path}.` });
  }
  if (err.code === 11000) {   // MongoDB duplicate key error
    return res.status(409).json({ success: false, error: "That value already exists (duplicate)." });
  }
  const status = err.status || 500;
  if (status >= 500) console.error(err);   // log unexpected errors for the developer
  res.status(status).json({
    success: false,
    error: status >= 500 ? "Internal server error." : err.message
  });
}

module.exports = { notFound, errorHandler };
