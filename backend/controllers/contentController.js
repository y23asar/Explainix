const { generateScript } = require("../ai");
const { findUserById } = require("../db/queries/userQueries");
const {
  findCachedContent,
  insertContent,
  incrementCacheHit,
  insertUserContent,
  getUserContentHistory,
} = require("../db/queries/contentQueries");
const { incrementTopicsExplored } = require("../db/queries/progressQueries");

async function generate(req, res, next) {
  try {
    const userId = req.user.user_id;
    const { topic, format } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "topic is required" });
    }

    const contentFormat = format || "video";

    // Fetch the user's current adaptive difficulty level (always fresh from DB)
    const user = await findUserById(userId);
    const difficultyLevel = user ? user.difficulty_level : "intermediate";

    // --- Feature 2: Cache-first lookup ---
    const cached = await findCachedContent(topic, contentFormat, difficultyLevel);

    if (cached) {
      await incrementCacheHit(cached.id);
      await insertUserContent(userId, cached.id);
      await incrementTopicsExplored(userId);

      return res.json({
        success: true,
        cached: true,
        difficulty_level: difficultyLevel,
        script: cached.script_json,
      });
    }

    // Cache miss — call OpenAI
    const script = await generateScript(topic, contentFormat, difficultyLevel);

    const content = await insertContent(topic, contentFormat, difficultyLevel, script);
    await insertUserContent(userId, content.id);
    await incrementTopicsExplored(userId);

    res.json({
      success: true,
      cached: false,
      difficulty_level: difficultyLevel,
      script,
    });
  } catch (err) {
    next(err);
  }
}

async function history(req, res, next) {
  try {
    const userId = req.user.user_id;
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);
    const items = await getUserContentHistory(userId, limit);
    res.json({ success: true, history: items });
  } catch (err) {
    next(err);
  }
}

module.exports = { generate, history };
