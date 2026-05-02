const pool = require("../index");

async function insertQuizAttempt(userId, contentId, score, totalQuestions, answersJson, difficultyLevel) {
  const scorePercent = ((score / totalQuestions) * 100).toFixed(2);
  const { rows } = await pool.query(
    `INSERT INTO quiz_attempts
       (user_id, content_id, score, total_questions, score_percent, answers_json, difficulty_level)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, score_percent, attempted_at`,
    [userId, contentId, score, totalQuestions, scorePercent, JSON.stringify(answersJson || []), difficultyLevel]
  );
  return rows[0];
}

// Returns the score_percent values for the last N attempts by this user
async function getLastNScores(userId, n = 3) {
  const { rows } = await pool.query(
    `SELECT score_percent
     FROM quiz_attempts
     WHERE user_id = $1
     ORDER BY attempted_at DESC
     LIMIT $2`,
    [userId, n]
  );
  return rows.map((r) => parseFloat(r.score_percent));
}

async function getUserQuizHistory(userId, limit = 20) {
  const { rows } = await pool.query(
    `SELECT qa.id, qa.score, qa.total_questions, qa.score_percent,
            qa.difficulty_level, qa.attempted_at,
            c.topic, c.format
     FROM quiz_attempts qa
     JOIN content c ON c.id = qa.content_id
     WHERE qa.user_id = $1
     ORDER BY qa.attempted_at DESC
     LIMIT $2`,
    [userId, limit]
  );
  return rows;
}

module.exports = { insertQuizAttempt, getLastNScores, getUserQuizHistory };
