const express = require("express");
const router = express.Router();
const Resume = require("../models/Resume");
const authMiddleware = require("../middleware/authMiddleware");

// Helper to prevent undefined properties and provide empty string fallbacks
const getSafeValue = (val) => {
  if (val === undefined || val === null) return "";
  return String(val);
};

// 💾 1. SAVE / UPDATE RESUME (POST /api/resume/save)
router.post("/save", authMiddleware, async (req, res) => {
  try {
    // 🛡️ Safe UserId extraction from token payload
    const userId = req.user?.id || req.user?._id || req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User credentials not found in token."
      });
    }

    const {
      name,
      title,
      email,
      phone,
      location,
      summary,
      skills,
      gradDegree,
      gradInstitution,
      gradScore,
      gradDuration,
      class12Degree,
      class12Institution,
      class12Score,
      class12Duration,
      class10Degree,
      class10Institution,
      class10Score,
      class10Duration,
      experience,
      projects,
      projectlinks,
      linkedin,
      github,
    } = req.body;

    // Creating safe mappings so no undefined properties throw errors in Mongoose
    const resumeFields = {
      user: userId,
      name: getSafeValue(name),
      title: getSafeValue(title),
      email: getSafeValue(email),
      phone: getSafeValue(phone),
      location: getSafeValue(location),
      summary: getSafeValue(summary),
      skills: getSafeValue(skills),
      gradDegree: getSafeValue(gradDegree),
      gradInstitution: getSafeValue(gradInstitution),
      gradScore: getSafeValue(gradScore),
      gradDuration: getSafeValue(gradDuration),
      class12Degree: getSafeValue(class12Degree),
      class12Institution: getSafeValue(class12Institution),
      class12Score: getSafeValue(class12Score),
      class12Duration: getSafeValue(class12Duration),
      class10Degree: getSafeValue(class10Degree),
      class10Institution: getSafeValue(class10Institution),
      class10Score: getSafeValue(class10Score),
      class10Duration: getSafeValue(class10Duration),
      experience: getSafeValue(experience),
      projects: getSafeValue(projects),
      projectlinks: getSafeValue(projectlinks), // Safely assigned
      linkedin: getSafeValue(linkedin),
      github: getSafeValue(github),
    };

    // Upsert options: Creates a new resume document if it doesn't exist, updates if it does.
    const savedResume = await Resume.findOneAndUpdate(
      { user: userId },
      { $set: resumeFields },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Resume saved to database successfully! ☁️",
      resume: savedResume,
    });
  } catch (error) {
    console.error("Resume Save Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while saving resume data to database.",
      error: error.message
    });
  }
});

// 📥 2. GET LOGGED-IN USER'S RESUME (GET /api/resume/my-resume)
router.get("/my-resume", authMiddleware, async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User credentials not found in token."
      });
    }

    const resume = await Resume.findOne({ user: userId });

    res.status(200).json({
      success: true,
      resume: resume || null,
    });
  } catch (error) {
    console.error("Resume Fetch Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching saved resume.",
      error: error.message
    });
  }
});

module.exports = router;
