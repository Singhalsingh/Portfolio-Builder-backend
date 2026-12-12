const mongoose = require("mongoose");

const PortfolioSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true // Ek user ka ek hi portfolio document rahega
  },
  username: { 
    type: String, 
    trim: true, 
    lowercase: true,
    sparse: true // Allows null initially without duplicate key errors
  },
  name: { type: String, required: true },
  title: { type: String, default: "Full Stack Developer" },
  email: { type: String },
  phone: { type: String, default: "" },
  location: { type: String, default: "" },
  skills: { type: String }, // Comma-separated or string format
  about: { type: String },
  experience: { type: String },
  education: { type: String },
  projects: { type: String },
  contact: { type: String },
  github: { type: String, default: "" },
  linkedin: { type: String, default: "" },
  givenservices: { type: String },
  selectedTemplate: { type: String, default: "modern-developer" }, // Live template selection
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Portfolio", PortfolioSchema);
