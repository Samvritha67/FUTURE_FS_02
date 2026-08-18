const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    // Free-text on purpose: real contact forms and referral sources vary a lot
    // ("Website Contact Form", "Instagram", "Referral - Priya", etc.)
    source: { type: String, trim: true, default: "Website Contact Form" },
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "converted", "lost"],
      default: "new",
    },
    notes: [noteSchema],
  },
  { timestamps: true }
);

leadSchema.index({ name: "text", email: "text" });

module.exports = mongoose.model("Lead", leadSchema);
