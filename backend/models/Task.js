const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  { name: { type: String, required: true }, weight: { type: Number, default: 1 } },
  { _id: false }
);
const resourceSchema = new mongoose.Schema(
  { title: String, url: String },
  { _id: false }
);

const taskSchema = new mongoose.Schema(
  {
    roadmap: { type: String, default: "full-stack-ai", index: true },
    level: { type: Number, required: true },
    levelTitle: { type: String, required: true },
    order: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    skills: [skillSchema],
    passMark: { type: Number, default: 70 },
    submissionType: { type: String, enum: ["repo", "notes", "both"], default: "both" },
    estimatedHours: Number,
    resources: [resourceSchema],
    isRevision: { type: Boolean, default: false },
  },
  { timestamps: true }
);

taskSchema.index({ roadmap: 1, order: 1 }, { unique: true });

module.exports = mongoose.model("Task", taskSchema);