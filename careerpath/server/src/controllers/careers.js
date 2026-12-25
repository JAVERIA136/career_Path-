// careers.js : the logic for each career endpoint, using Mongoose.
// Express 5 passes errors from async functions to the error handler automatically.
const mongoose = require("mongoose");
const Career = require("../models/Career");

// MongoDB ids look like 62847d7e65d79e2b2e304a81. Reject anything that is not shaped like one.
function checkId(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ success: false, error: "Career id is not valid." });
    return false;
  }
  return true;
}

// READ all
exports.list = async (req, res) => {
  const careers = await Career.find().sort({ _id: 1 });
  res.status(200).json({ success: true, count: careers.length, data: careers });
};

// READ one
exports.getOne = async (req, res) => {
  if (!checkId(req, res)) return;
  const career = await Career.findById(req.params.id);
  if (!career) return res.status(404).json({ success: false, error: "Career not found." });
  res.status(200).json({ success: true, data: career });
};

// CREATE
exports.create = async (req, res) => {
  const career = await Career.create(req.body);
  res.status(201).json({ success: true, message: "Career created.", data: career });
};

// UPDATE (find, change the fields, save, so the schema rules run again)
exports.update = async (req, res) => {
  if (!checkId(req, res)) return;
  const career = await Career.findById(req.params.id);
  if (!career) return res.status(404).json({ success: false, error: "Career not found." });

  career.set(req.body);
  await career.save();
  res.status(200).json({ success: true, message: "Career updated.", data: career });
};

// DELETE
exports.remove = async (req, res) => {
  if (!checkId(req, res)) return;
  const career = await Career.findByIdAndDelete(req.params.id);
  if (!career) return res.status(404).json({ success: false, error: "Career not found." });
  res.status(200).json({ success: true, message: "Career deleted.", data: { id: career.id, slug: career.slug, name: career.name } });
};
