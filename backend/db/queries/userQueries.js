const pool = require("../index");

async function createUser({
  email,
  passwordHash,
  firstName,
  middleName,
  lastName,
  displayName,
  countryRegion,
  dobMonth,
  dobDay,
  dobYear,
  role,
  phone,
  favoriteSubject,
  stage,
  stream,
  degree,
  ageBucket,
  agePrimary1,
  agePrimary2,
  ageFollow1,
  ageFollow2,
  preferredFormat,
}) {
  const { rows } = await pool.query(
    `INSERT INTO users (
      email, password_hash, first_name, middle_name, last_name, display_name,
      country_region, dob_month, dob_day, dob_year, role, phone,
      favorite_subject, stage, stream, degree, age_bucket,
      age_primary1, age_primary2, age_follow1, age_follow2, preferred_format
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22
    ) RETURNING id, email, display_name, difficulty_level, preferred_format, created_at`,
    [
      email, passwordHash, firstName, middleName || null, lastName, displayName,
      countryRegion || null, dobMonth || null, dobDay || null, dobYear || null,
      role || "Student", phone || null,
      favoriteSubject || null, stage || null, stream || null, degree || null,
      ageBucket || null, agePrimary1 || null, agePrimary2 || null,
      ageFollow1 || null, ageFollow2 || null, preferredFormat || "video",
    ]
  );
  return rows[0];
}

async function findUserByEmail(email) {
  const { rows } = await pool.query(
    `SELECT id, email, password_hash, display_name, first_name, last_name,
            difficulty_level, preferred_format, favorite_subject, stage, stream,
            role, age_bucket, last_active_at
     FROM users WHERE email = $1`,
    [email]
  );
  return rows[0] || null;
}

async function findUserById(id) {
  const { rows } = await pool.query(
    `SELECT id, email, display_name, first_name, last_name,
            difficulty_level, preferred_format, favorite_subject, stage, stream,
            role, age_bucket, country_region, created_at, last_active_at
     FROM users WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

async function updateDifficultyLevel(userId, difficultyLevel) {
  await pool.query(
    `UPDATE users SET difficulty_level = $1, last_active_at = NOW() WHERE id = $2`,
    [difficultyLevel, userId]
  );
}

async function updateLastActive(userId) {
  await pool.query(
    `UPDATE users SET last_active_at = NOW() WHERE id = $1`,
    [userId]
  );
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateDifficultyLevel,
  updateLastActive,
};
