const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  googleAuth // <--- Is import ko humne add kiya hai
} = require("../controllers/authController");

// Registration API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Google Sign-In/Register API
router.post("/google", googleAuth); // <--- Google login/signup routes successfully linked

module.exports = router;
