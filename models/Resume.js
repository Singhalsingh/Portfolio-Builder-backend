const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // Har logged-in user ka ek resume record rahega
    },
    name: { type: String, default: "" },
    title: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    summary: { type: String, default: "" },
    skills: { type: String, default: "" },

    // 🎓 Graduation (BCA / College)
    gradDegree: { type: String, default: "" },
    gradInstitution: { type: String, default: "" },
    gradScore: { type: String, default: "" },
    gradDuration: { type: String, default: "" },

    // 🏫 Class XII (Intermediate)
    class12Degree: { type: String, default: "" },
    class12Institution: { type: String, default: "" },
    class12Score: { type: String, default: "" },
    class12Duration: { type: String, default: "" },

    // 🎒 Class X (High School)
    class10Degree: { type: String, default: "" },
    class10Institution: { type: String, default: "" },
    class10Score: { type: String, default: "" },
    class10Duration: { type: String, default: "" },

    experience: { type: String, default: "" },
    projects: { type: String, default: "" },
    projectlinks: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    github: { type: String, default: "" },

    // 🚀 NEW: Added Certifications field
    certfications: { type: String, default: "" },

    // 🚀 NEW: Added Leadership & Achievements field
    leadership: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
