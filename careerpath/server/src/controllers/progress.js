// progress.js : saves and reads the logged-in student's skill progress.
const UserSkill = require("../models/UserSkill");

// GET /api/progress  -> { "SQL": "done", "CSS": "learning" }
exports.getAll = async (req, res) => {
  const rows = await UserSkill.find({ user: req.userId }).lean();
  const statuses = Object.fromEntries(rows.map(r => [r.skill, r.status]));
  res.status(200).json({ success: true, data: statuses });
};

// PUT /api/progress/:skill   body: { "status": "done" }
exports.setOne = async (req, res) => {
  const skill = req.params.skill;
  const row = await UserSkill.findOneAndUpdate(
    { user: req.userId, skill },
    { status: req.body.status },
    { upsert: true, new: true, runValidators: true }   // create the row if it does not exist yet
  );
  res.status(200).json({ success: true, data: { skill: row.skill, status: row.status } });
};

// POST /api/progress/sync   body: { "statuses": { "SQL": "done" } }
// Used once, when a guest creates an account, to keep their browser progress.
exports.sync = async (req, res) => {
  const entries = Object.entries(req.body.statuses);
  if (entries.length > 0) {
    await UserSkill.bulkWrite(
      entries.map(([skill, status]) => ({
        updateOne: {
          filter: { user: req.userId, skill },
          update: { $set: { status } },
          upsert: true
        }
      }))
    );
  }
  res.status(200).json({ success: true, message: `Synced ${entries.length} skill(s).` });
};