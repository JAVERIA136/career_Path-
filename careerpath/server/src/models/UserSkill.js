// UserSkill.js : one row per student per skill. Stores whether the skill is todo, learning or done.
const mongoose = require("mongoose");

const userSkillSchema = new mongoose.Schema(
  {
    user:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    skill:  { type: String, required: true, trim: true, maxlength: 80 },
    status: { type: String, enum: ["todo", "learning", "done"], required: true }
  },
  { timestamps: true }
);

// A student can have only one status per skill. This index enforces it.
userSkillSchema.index({ user: 1, skill: 1 }, { unique: true });

module.exports = mongoose.model("UserSkill", userSkillSchema);