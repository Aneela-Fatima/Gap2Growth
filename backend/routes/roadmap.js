const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Task = require("../models/Task");
const Assignment = require("../models/Assignment");

const router = express.Router();

// Give a new student their first task
async function ensureFirstAssignment(userId, roadmap) {
  const count = await Assignment.countDocuments({ user: userId });
  if (count > 0) return;
  const first = await Task.findOne({ roadmap, isRevision: false }).sort({ order: 1 });
  if (first) await Assignment.create({ user: userId, task: first._id });
}

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(401).json({ message: "User not found" });
    await ensureFirstAssignment(user._id, user.roadmap);

    const tasks = await Task.find({ roadmap: user.roadmap, isRevision: false })
      .sort({ order: 1 })
      .lean();
    const assignments = await Assignment.find({ user: user._id }).lean();
    const byTask = new Map(assignments.map((a) => [String(a.task), a]));

    const levels = new Map();
    let passed = 0;
    for (const t of tasks) {
      const a = byTask.get(String(t._id));
      const status = a ? a.status : "locked";
      if (status === "passed") passed++;
      if (!levels.has(t.level)) {
        levels.set(t.level, { level: t.level, title: t.levelTitle, tasks: [] });
      }
      levels.get(t.level).tasks.push({
        id: t._id,
        title: t.title,
        order: t.order,
        estimatedHours: t.estimatedHours,
        skills: t.skills.map((s) => s.name),
        status,
        attempts: a ? a.attempts : 0,
      });
    }

    res.json({
      roadmap: user.roadmap,
      progress: {
        passed,
        total: tasks.length,
        percent: tasks.length ? Math.round((passed / tasks.length) * 100) : 0,
      },
      levels: [...levels.values()],
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;