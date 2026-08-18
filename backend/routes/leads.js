const express = require("express");
const Lead = require("../models/Lead");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// Every route below requires a logged-in admin
router.use(requireAuth);

// GET /api/leads
// Supports ?status=new&source=Website&search=priya&sort=-createdAt
router.get("/", async (req, res) => {
  try {
    const { status, source, search, sort } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (source) filter.source = source;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { source: { $regex: search, $options: "i" } },
      ];
    }

    const leads = await Lead.find(filter).sort(sort || "-createdAt");
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch leads.", error: err.message });
  }
});

// GET /api/leads/stats/summary - simple analytics for the dashboard
router.get("/stats/summary", async (req, res) => {
  try {
    const total = await Lead.countDocuments();
    const byStatus = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const summary = { total, new: 0, contacted: 0, converted: 0, lost: 0 };
    byStatus.forEach((row) => {
      summary[row._id] = row.count;
    });

    const conversionRate = total > 0 ? ((summary.converted / total) * 100).toFixed(1) : "0.0";

    res.json({ ...summary, conversionRate });
  } catch (err) {
    res.status(500).json({ message: "Could not compute stats.", error: err.message });
  }
});

// GET /api/leads/:id
router.get("/:id", async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found." });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch lead.", error: err.message });
  }
});

// POST /api/leads - create a new lead (this is what a "contact form" would call,
// though that endpoint is public - see server.js for the public intake route)
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, source, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required." });
    }
    const lead = await Lead.create({ name, email, phone, source, message });
    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: "Could not create lead.", error: err.message });
  }
});

// PATCH /api/leads/:id - update lead details and/or status
router.patch("/:id", async (req, res) => {
  try {
    const { name, email, phone, source, message, status } = req.body;
    const validStatuses = ["new", "contacted", "converted", "lost"];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(", ")}` });
    }

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (phone !== undefined) updates.phone = phone;
    if (source !== undefined) updates.source = source;
    if (message !== undefined) updates.message = message;
    if (status !== undefined) updates.status = status;

    const lead = await Lead.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!lead) return res.status(404).json({ message: "Lead not found." });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: "Could not update lead.", error: err.message });
  }
});

// POST /api/leads/:id/notes - add a follow-up note to a lead
router.post("/:id/notes", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Note text is required." });
    }

    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found." });

    lead.notes.push({ text: text.trim() });
    await lead.save();

    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ message: "Could not add note.", error: err.message });
  }
});

// DELETE /api/leads/:id/notes/:noteId
router.delete("/:id/notes/:noteId", async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found." });

    lead.notes = lead.notes.filter((n) => n._id.toString() !== req.params.noteId);
    await lead.save();

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: "Could not delete note.", error: err.message });
  }
});

// DELETE /api/leads/:id
router.delete("/:id", async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found." });
    res.json({ message: "Lead deleted.", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Could not delete lead.", error: err.message });
  }
});

module.exports = router;
