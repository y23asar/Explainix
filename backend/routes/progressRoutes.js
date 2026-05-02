const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const { getSummary } = require("../controllers/progressController");

router.get("/", authMiddleware, getSummary);

module.exports = router;
