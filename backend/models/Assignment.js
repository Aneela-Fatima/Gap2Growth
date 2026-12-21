const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    task: { type: mongoose.Schema.Types.ObjectId, ref: "Task", required: true },
    status: {
      type: String,
      enum: ["current", "submitted", "passed", "needs_revision"],
      default: "current",
    },
    attempts: { type: Number, default: 0 },
  },
  { timestamps: true }
);

assignmentSchema.index({ user: 1, task: 1 }, { unique: true });

module.exports = mongoose.model("Assignment", assignmentSchema);