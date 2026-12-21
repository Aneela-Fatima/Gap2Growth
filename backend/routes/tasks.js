const express = require("express");
const mongoose = require("mongoose");
const auth = require("../middleware/auth");
const Task = require("../models/Task");
const Assignment = require("../models/Assignment");

const router = express.Router();

// The task the student is working on now
router.get("/current", auth, async (req, res) => {
  try {
    const a = await Assignment.findOne({
      user: req.user.id,
      status: { $in: ["current", "needs_revision", "submitted"] },
    })
      .sort({ updatedAt: -1 })
      .populate("task");
    if (!a) return res.json({ task: null });
    res.json({ task: a.task, assignment: { status: a.status, attempts: a.attempts } });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// One task, only if it is unlocked for this student
router.get("/:id", auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid task id" });
    const a = await Assignment.findOne({ user: req.user.id, task: req.params.id });
    if (!a) return res.status(403).json({ message: "This task is locked" });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ task, assignment: { status: a.status, attempts: a.attempts } });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;