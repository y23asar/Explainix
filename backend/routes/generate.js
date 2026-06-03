const express = require("express");
const router = express.Router();
const { generateScript } = require("../ai");
const { generateVoice } = require("../voice");
const { generateVideo } = require("../video");

// POST /api/generate
router.post("/generate", async (req, res) => {
  const { topic, format, character = "default", reelCount = 4 } = req.body;

  if (!topic) {
    return res.status(400).json({ error: "Topic is required" });
  }

  try {
    // Step 1 — Generate script
    console.log(`\n[Pipeline] Step 1: Generating script for "${topic}"...`);
    const script = await generateScript(topic, format || "video");

    // Step 2 — Generate voice
    console.log(`\n[Pipeline] Step 2: Generating voice...`);
    const { audioUrl } = await generateVoice(script.voiceScript, character);

    // Step 3 — Generate videos
    console.log(`\n[Pipeline] Step 3: Generating ${reelCount} video reels...`);
    const { videoUrls } = await generateVideo(
      script.scenes,
      audioUrl,
      script.voiceScript,
      reelCount,
      character
    );

    res.json({
      success: true,
      script,
      audioUrl,
      videoUrls,
    });

  } catch (error) {
    console.error("[Pipeline] Error:", error.message);
    res.status(500).json({ error: error.message || "Pipeline failed" });
  }
});

module.exports = router;