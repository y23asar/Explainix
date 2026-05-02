const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const {
  topTopics,
  scoresByTopic,
  userTrend,
  formatBreakdown,
  platformSummary,
} = require("../controllers/analyticsController");

// Public analytics (no auth needed — useful for evaluators / demo)
router.get("/topics",  topTopics);
router.get("/scores",  scoresByTopic);
router.get("/formats", formatBreakdown);
router.get("/summary", platformSummary);

// User-specific trend requires auth
router.get("/trend", authMiddleware, userTrend);

module.exports = router;
