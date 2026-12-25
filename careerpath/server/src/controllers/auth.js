// auth.js : register, login and "who am I".
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function makeToken(user) {
  // The token holds the user id (sub) and expires in 1 day.
  return jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" });
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, goalCareer: user.goalCareer };
}

// POST /api/auth/register
exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);   // 10 = how much work bcrypt does
  const user = await User.create({ name, email, passwordHash });   // duplicate email -> 409 (error handler)
  res.status(201).json({ success: true, token: makeToken(user), user: publicUser(user) });
};

// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+passwordHash");
  const ok = user && (await bcrypt.compare(password, user.passwordHash));

  // Same message for "no such email" and "wrong password", so attackers cannot tell which one failed.
  if (!ok) return res.status(401).json({ success: false, error: "Email or password is incorrect." });

  res.status(200).json({ success: true, token: makeToken(user), user: publicUser(user) });
};

// GET /api/auth/me   (needs a token)
exports.me = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, error: "Account not found." });
  res.status(200).json({ success: true, user: publicUser(user) });
};