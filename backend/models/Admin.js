const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // Stored as a bcrypt hash. Hashing is done by the caller (see seed.js)
    // rather than a pre-save hook, so both seeding and any future
    // "create admin" flow hash exactly once, predictably.
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admin", adminSchema);
