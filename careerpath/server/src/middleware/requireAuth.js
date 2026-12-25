// requireAuth.js : checks the login token. No token or a bad token stops the request with 401.
const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const [type, token] = (req.header("authorization") || "").split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ success: false, error: "Please log in first." });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.sub;          // the logged-in student's id
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: "Your session has expired. Please log in again." });
  }
}

module.exports = requireAuth;