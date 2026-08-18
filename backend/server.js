require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Lead = require("./models/Lead");

const authRoutes = require("./routes/auth");
const leadRoutes = require("./routes/leads");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "mini-crm-backend" });
});

// PUBLIC intake endpoint - this is the one a real website's contact form
// would POST to. No login required, since visitors aren't admins.
// It only ever creates a lead with status "new" - nothing else.
app.post("/api/public/contact", async (req, res) => {
  try {
    const { name, email, phone, message, source } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required." });
    }
    const lead = await Lead.create({
      name,
      email,
      phone,
      message,
      source: source || "Website Contact Form",
    });
    res.status(201).json({ message: "Thanks! We'll be in touch soon.", leadId: lead._id });
  } catch (err) {
    res.status(500).json({ message: "Could not submit form.", error: err.message });
  }
});

// Admin-only API
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Mini CRM API running on http://localhost:${PORT}`));
