const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const { generate, history } = require("../controllers/contentController");

router.post("/generate", authMiddleware, generate);
router.get("/history", authMiddleware, history);

module.exports = router;
