const pool = require("../index");

async function createProgressRow(userId) {
  await pool.query(
    `INSERT INTO user_progress (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING`,
    [userId]
  );
}

async function getProgressByUserId(userId) {
  const { rows } = await pool.query(
    `SELECT topics_explored, total_quizzes_taken,
            average_score_percent, last_active_at, updated_at
     FROM user_progress WHERE user_id = $1`,
    [userId]
  );
  return rows[0] || null;
}

async function incrementTopicsExplored(userId) {
  await pool.query(
    `UPDATE user_progress
     SET topics_explored = topics_explored + 1,
         last_active_at  = NOW(),
         updated_at      = NOW()
     WHERE user_id = $1`,
    [userId]
  );
}

async function updateQuizProgress(userId, score, totalQuestions) {
  await pool.query(
    `UPDATE user_progress
     SET total_quizzes_taken   = total_quizzes_taken + 1,
         total_score_sum       = total_score_sum + $2,
         total_questions_sum   = total_questions_sum + $3,
         average_score_percent = CASE
           WHEN (total_questions_sum + $3) > 0
           THEN ROUND((total_score_sum + $2)::NUMERIC / (total_questions_sum + $3) * 100, 2)
           ELSE 0
         END,
         last_active_at        = NOW(),
         updated_at            = NOW()
     WHERE user_id = $1`,
    [userId, score, totalQuestions]
  );
}

module.exports = {
  createProgressRow,
  getProgressByUserId,
  incrementTopicsExplored,
  updateQuizProgress,
};
