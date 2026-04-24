const express = require("express");
const router = express.Router();
const { generateScript } = require("../ai");

// POST /api/generate
// Receives topic from frontend, returns structured script
router.post("/generate", async (req, res) => {
  const { topic, format } = req.body;

  if (!topic) {
    return res.status(400).json({ error: "Topic is required" });
  }

  try {
    const script = await generateScript(topic, format || "video");
    res.json({ success: true, script });
  } catch (error) {
    console.error("Script generation failed:", error.message);
    res.status(500).json({ error: "Failed to generate script" });
  }
});

module.exports = router;
