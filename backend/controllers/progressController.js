const { findUserById } = require("../db/queries/userQueries");
const { getProgressByUserId } = require("../db/queries/progressQueries");

async function getSummary(req, res, next) {
  try {
    const userId = req.user.user_id;
    const [user, progress] = await Promise.all([
      findUserById(userId),
      getProgressByUserId(userId),
    ]);

    res.json({
      success: true,
      profile: {
        display_name: user.display_name,
        favorite_subject: user.favorite_subject,
        difficulty_level: user.difficulty_level,
        preferred_format: user.preferred_format,
        last_active_at: user.last_active_at,
      },
      progress: progress || {
        topics_explored: 0,
        total_quizzes_taken: 0,
        average_score_percent: 0,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getSummary };
