const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, findUserByEmail } = require("../db/queries/userQueries");
const { createProgressRow } = require("../db/queries/progressQueries");

async function register(req, res, next) {
  try {
    const {
      email, password, firstName, middleName, lastName,
      countryRegion, dobMonth, dobDay, dobYear, role, phone,
      favoriteSubject, stage, stream, degree, ageBucket,
      agePrimary1, agePrimary2, ageFollow1, ageFollow2, preferredFormat,
    } = req.body;

    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: "email, password, firstName, and lastName are required" });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const displayName = [firstName, middleName, lastName].filter(Boolean).join(" ");

    const user = await createUser({
      email, passwordHash, firstName, middleName, lastName, displayName,
      countryRegion, dobMonth, dobDay, dobYear, role, phone,
      favoriteSubject, stage, stream, degree, ageBucket,
      agePrimary1, agePrimary2, ageFollow1, ageFollow2, preferredFormat,
    });

    // Seed the progress row immediately so it always exists
    await createProgressRow(user.id);

    const token = jwt.sign(
      { user_id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({ success: true, token, user });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email and password are required" });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign(
      { user_id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const { password_hash, ...safeUser } = user;
    res.json({ success: true, token, user: safeUser });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
