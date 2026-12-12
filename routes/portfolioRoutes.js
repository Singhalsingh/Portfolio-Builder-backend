const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware"); // ensures req.user is populated
const { savePortfolio, updateTemplate } = require("../controllers/portfolioController");

router.post("/", authMiddleware, savePortfolio);
router.put("/", authMiddleware, savePortfolio);
router.patch("/template", authMiddleware, updateTemplate);

module.exports = router;