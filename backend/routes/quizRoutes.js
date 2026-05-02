const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const { submit, quizHistory } = require("../controllers/quizController");

router.post("/submit", authMiddleware, submit);
router.get("/history", authMiddleware, quizHistory);

module.exports = router;
