const Portfolio = require("../models/Portfolio");

// Helper to normalize comma-separated strings or arrays into a clean array of strings
function normalizeStringArray(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

// 1. Create or update the logged-in user's portfolio
exports.savePortfolio = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: user not found" });
    }

    const {
      username,
      name,
      title,
      email,
      phone,
      location,
      skills,
      about,
      experience,
      education,
      projects,
      projectlinks,
      contact,
      github,
      linkedin,
      givenservices,
      givenServices,
      selectedTemplate,
      isPublished
    } = req.body;

    // Build update object only with provided fields so partial saves don't wipe data
    const updateData = {};

    if (username !== undefined && String(username).trim()) {
      updateData.username = String(username).trim().toLowerCase().replace(/\s+/g, "");
    }
    if (name !== undefined) updateData.name = name;
    if (title !== undefined) updateData.title = title;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (location !== undefined) updateData.location = location;
    if (about !== undefined) updateData.about = about;
    if (education !== undefined) updateData.education = education;
    if (contact !== undefined) updateData.contact = contact;
    if (github !== undefined) updateData.github = github;
    if (linkedin !== undefined) updateData.linkedin = linkedin;
    if (isPublished !== undefined) updateData.isPublished = isPublished;
    if (selectedTemplate !== undefined) {
      updateData.selectedTemplate = selectedTemplate;
    }

    // Handle skills (works whether your schema expects an Array or a String)
    if (skills !== undefined) {
      updateData.skills = Array.isArray(skills)
        ? normalizeStringArray(skills)
        : skills;
    }

    // Handle services (supports both givenservices and givenServices)
    const servicesInput = givenServices !== undefined ? givenServices : givenservices;
    if (servicesInput !== undefined) {
      updateData.givenServices = Array.isArray(servicesInput)
        ? normalizeStringArray(servicesInput)
        : servicesInput;
    }

    // Handle experience & projects (array/object or string)
    if (experience !== undefined) updateData.experience = experience;
    if (projects !== undefined) updateData.projects = projects;
    if (projectlinks !== undefined) updateData.projectlinks = projectlinks;

    // Check existing portfolio for this user
    const existing = await Portfolio.findOne({ user: userId });
    if (!existing && (!name || !String(name).trim())) {
      return res.status(400).json({ success: false, message: "Name is required to create a portfolio" });
    }

    // Auto-generate username if creating for the first time and none was provided
    if (!existing && !updateData.username) {
      const baseSlug = (name || "user")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 12);
      updateData.username = `${baseSlug}${String(userId).slice(-4)}`;
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { user: userId },
      {
        $set: updateData,
        $setOnInsert: { user: userId }
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(200).json({
      success: true,
      message: existing ? "Portfolio updated successfully" : "Portfolio created successfully",
      portfolio
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: Object.values(error.errors).map((err) => err.message)
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to save portfolio",
      error: error.message
    });
  }
};

// 2. Lightweight handler just for switching the live template
exports.updateTemplate = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const { selectedTemplate } = req.body;

    if (!selectedTemplate) {
      return res.status(400).json({ success: false, message: "selectedTemplate is required" });
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { user: userId },
      { $set: { selectedTemplate } },
      { new: true, runValidators: true }
    );

    if (!portfolio) {
      return res.status(404).json({ success: false, message: "Portfolio not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Template updated",
      selectedTemplate: portfolio.selectedTemplate,
      portfolio
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update template",
      error: error.message
    });
  }
};

// 3. Get logged-in user's own portfolio (for Dashboard / Form prefill)
exports.getMyPortfolio = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const portfolio = await Portfolio.findOne({ user: userId });

    return res.status(200).json({
      success: true,
      portfolio: portfolio || null
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch portfolio",
      error: error.message
    });
  }
};

//
