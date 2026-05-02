const pool = require("../index");

// Top 10 most-demanded topics across all users
// total_demand = direct generations + cache reuses
async function getTopTopics() {
  const { rows } = await pool.query(
    `SELECT c.topic,
            COUNT(uc.id)                         AS generation_count,
            c.cache_hit_count                    AS reuse_count,
            COUNT(uc.id) + c.cache_hit_count     AS total_demand
     FROM content c
     LEFT JOIN user_content uc ON uc.content_id = c.id
     GROUP BY c.id, c.topic, c.cache_hit_count
     ORDER BY total_demand DESC
     LIMIT 10`
  );
  return rows;
}

// Average quiz score per topic (only topics with >= 2 attempts)
async function getScoresByTopic() {
  const { rows } = await pool.query(
    `SELECT c.topic,
            COUNT(qa.id)                        AS attempt_count,
            ROUND(AVG(qa.score_percent), 2)     AS avg_score_percent,
            MAX(qa.score_percent)               AS highest_score,
            MIN(qa.score_percent)               AS lowest_score
     FROM quiz_attempts qa
     JOIN content c ON c.id = qa.content_id
     GROUP BY c.topic
     HAVING COUNT(qa.id) >= 2
     ORDER BY avg_score_percent DESC`
  );
  return rows;
}

// Score improvement trend for a specific user using window functions.
// attempt_number: chronological order per (user, topic)
// score_delta:    improvement vs previous attempt on the same topic
async function getUserScoreTrend(userId) {
  const { rows } = await pool.query(
    `SELECT c.topic,
            qa.score_percent,
            qa.attempted_at,
            ROW_NUMBER() OVER (
              PARTITION BY qa.user_id, c.topic
              ORDER BY qa.attempted_at ASC
            )                                   AS attempt_number,
            qa.score_percent - LAG(qa.score_percent) OVER (
              PARTITION BY qa.user_id, c.topic
              ORDER BY qa.attempted_at ASC
            )                                   AS score_delta
     FROM quiz_attempts qa
     JOIN content c ON c.id = qa.content_id
     WHERE qa.user_id = $1
     ORDER BY c.topic, qa.attempted_at ASC`,
    [userId]
  );
  return rows;
}

// Content format breakdown: video / meme / quiz usage share (%)
async function getFormatBreakdown() {
  const { rows } = await pool.query(
    `SELECT c.format,
            COUNT(uc.id)                                            AS usage_count,
            ROUND(
              COUNT(uc.id)::NUMERIC / NULLIF(SUM(COUNT(uc.id)) OVER (), 0) * 100,
              2
            )                                                       AS usage_percent
     FROM content c
     JOIN user_content uc ON uc.content_id = c.id
     GROUP BY c.format
     ORDER BY usage_count DESC`
  );
  return rows;
}

// Platform-wide summary stats (admin / evaluator overview card)
async function getPlatformSummary() {
  const { rows } = await pool.query(
    `SELECT COUNT(DISTINCT u.id)              AS total_users,
            COUNT(DISTINCT c.id)              AS unique_topics_generated,
            COUNT(DISTINCT uc.id)             AS total_generations,
            ROUND(AVG(qa.score_percent), 2)   AS platform_avg_score,
            SUM(c.cache_hit_count)            AS total_cache_hits
     FROM users u
     LEFT JOIN user_content uc ON uc.user_id   = u.id
     LEFT JOIN content c       ON c.id          = uc.content_id
     LEFT JOIN quiz_attempts qa ON qa.user_id   = u.id`
  );
  return rows[0];
}

module.exports = {
  getTopTopics,
  getScoresByTopic,
  getUserScoreTrend,
  getFormatBreakdown,
  getPlatformSummary,
};
