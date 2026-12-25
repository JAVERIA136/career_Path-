// User.js : a student account. The password is stored only as a hash.
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },   // select:false = hidden from normal queries
    goalCareer:   { type: String, default: "" }                       // the career slug, e.g. "python"
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);