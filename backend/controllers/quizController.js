const { findUserById, updateDifficultyLevel } = require("../db/queries/userQueries");
const { insertQuizAttempt, getLastNScores, getUserQuizHistory } = require("../db/queries/quizQueries");
const { updateQuizProgress } = require("../db/queries/progressQueries");

// Compute new difficulty level from recent scores
function computeDifficulty(scores) {
  if (!scores.length) return "intermediate";
  const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
  if (avg > 80) return "advanced";
  if (avg < 50) return "simplified";
  return "intermediate";
}

const DIFFICULTY_MESSAGES = {
  advanced:     "Excellent work! Your level has been upgraded to Advanced.",
  simplified:   "Keep practicing! We've adjusted your level to Simplified to help you build confidence.",
  intermediate: "Good effort! You're progressing at Intermediate level.",
};

async function submit(req, res, next) {
  try {
    const userId = req.user.user_id;
    const { content_id, score, total_questions, answers } = req.body;

    if (!content_id || score == null || !total_questions) {
      return res.status(400).json({ error: "content_id, score, and total_questions are required" });
    }
    if (score < 0 || score > total_questions) {
      return res.status(400).json({ error: "score must be between 0 and total_questions" });
    }

    const user = await findUserById(userId);
    const difficultyLevel = user ? user.difficulty_level : "intermediate";

    // 1. Record this attempt
    const attempt = await insertQuizAttempt(
      userId, content_id, score, total_questions, answers, difficultyLevel
    );

    // 2. Adaptive difficulty: evaluate last 3 scores
    const recentScores = await getLastNScores(userId, 3);
    const newDifficulty = computeDifficulty(recentScores);

    // 3. Update user difficulty if changed
    if (newDifficulty !== difficultyLevel) {
      await updateDifficultyLevel(userId, newDifficulty);
    }

    // 4. Update running progress totals
    await updateQuizProgress(userId, score, total_questions);

    res.json({
      success: true,
      score_percent: parseFloat(attempt.score_percent),
      new_difficulty_level: newDifficulty,
      previous_difficulty_level: difficultyLevel,
      message: DIFFICULTY_MESSAGES[newDifficulty],
    });
  } catch (err) {
    next(err);
  }
}

async function quizHistory(req, res, next) {
  try {
    const userId = req.user.user_id;
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);
    const items = await getUserQuizHistory(userId, limit);
    res.json({ success: true, history: items });
  } catch (err) {
    next(err);
  }
}

module.exports = { submit, quizHistory };
