const pool = require("../index");

async function findCachedContent(topic, format, difficultyLevel) {
  const { rows } = await pool.query(
    `SELECT id, script_json, cache_hit_count
     FROM content
     WHERE LOWER(topic) = LOWER($1)
       AND format = $2
       AND difficulty_level = $3
       AND status = 'active'`,
    [topic, format, difficultyLevel]
  );
  return rows[0] || null;
}

async function insertContent(topic, format, difficultyLevel, scriptJson) {
  const { rows } = await pool.query(
    `INSERT INTO content (topic, format, difficulty_level, script_json)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (LOWER(topic), format, difficulty_level)
     DO UPDATE SET script_json = EXCLUDED.script_json, updated_at = NOW()
     RETURNING id, cache_hit_count`,
    [topic, format, difficultyLevel, JSON.stringify(scriptJson)]
  );
  return rows[0];
}

async function incrementCacheHit(contentId) {
  await pool.query(
    `UPDATE content SET cache_hit_count = cache_hit_count + 1, updated_at = NOW()
     WHERE id = $1`,
    [contentId]
  );
}

async function insertUserContent(userId, contentId) {
  const { rows } = await pool.query(
    `INSERT INTO user_content (user_id, content_id) VALUES ($1, $2) RETURNING id`,
    [userId, contentId]
  );
  return rows[0];
}

async function getUserContentHistory(userId, limit = 20) {
  const { rows } = await pool.query(
    `SELECT c.id, c.topic, c.format, c.difficulty_level, c.script_json,
            c.cache_hit_count, uc.generated_at
     FROM user_content uc
     JOIN content c ON c.id = uc.content_id
     WHERE uc.user_id = $1
     ORDER BY uc.generated_at DESC
     LIMIT $2`,
    [userId, limit]
  );
  return rows;
}

module.exports = {
  findCachedContent,
  insertContent,
  incrementCacheHit,
  insertUserContent,
  getUserContentHistory,
};
