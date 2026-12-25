// adminKey.js : protects the routes that change data, until real login (with roles) exists.
const crypto = require("crypto");

// Compares two texts without leaking how many characters matched (timing-safe).
function same(a, b) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function adminKey(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) {
    return res.status(403).json({ success: false, error: "Write access is disabled: ADMIN_API_KEY is not set on the server." });
  }
  const key = req.header("x-admin-key");
  if (!key) return res.status(401).json({ success: false, error: "Admin key is missing. Send it in the x-admin-key header." });
  if (!same(key, expected)) return res.status(403).json({ success: false, error: "Invalid admin key." });
  next();
}

module.exports = adminKey;
