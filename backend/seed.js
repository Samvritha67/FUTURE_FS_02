// Run with: npm run seed
// Creates a default admin account (from .env) and a few sample leads
// so the dashboard isn't empty the first time you open it.

require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const Lead = require("./models/Lead");

async function seed() {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || "admin@minicrm.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const existingAdmin = await Admin.findOne({ email });
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(password, 10);
    await Admin.create({ name: "Admin", email, password: hashed });
    console.log(`Admin created -> email: ${email} | password: ${password}`);
  } else {
    console.log(`Admin already exists -> ${email}`);
  }

  const leadCount = await Lead.countDocuments();
  if (leadCount === 0) {
    await Lead.insertMany([
      {
        name: "Priya Sharma",
        email: "priya.sharma@example.com",
        phone: "9876543210",
        source: "Website Contact Form",
        message: "Interested in a website redesign quote.",
        status: "new",
      },
      {
        name: "Arjun Mehta",
        email: "arjun.mehta@example.com",
        phone: "9123456780",
        source: "Instagram",
        message: "Saw your work, want to discuss a logo project.",
        status: "contacted",
        notes: [{ text: "Called on Monday, follow up with a proposal by Friday." }],
      },
      {
        name: "Sara Fernandes",
        email: "sara.f@example.com",
        phone: "9988776655",
        source: "Referral",
        message: "Referred by an existing client, needs an e-commerce store.",
        status: "converted",
        notes: [
          { text: "Signed the contract on 2026-08-01." },
          { text: "Kickoff call scheduled for next week." },
        ],
      },
    ]);
    console.log("Sample leads created.");
  } else {
    console.log("Leads already exist, skipping sample data.");
  }

  await mongoose.disconnect();
  console.log("Seeding complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
