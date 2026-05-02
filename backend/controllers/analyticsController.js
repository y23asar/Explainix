const {
  getTopTopics,
  getScoresByTopic,
  getUserScoreTrend,
  getFormatBreakdown,
  getPlatformSummary,
} = require("../db/queries/analyticsQueries");

async function topTopics(req, res, next) {
  try {
    const data = await getTopTopics();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function scoresByTopic(req, res, next) {
  try {
    const data = await getScoresByTopic();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function userTrend(req, res, next) {
  try {
    const userId = req.user.user_id;
    const data = await getUserScoreTrend(userId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function formatBreakdown(req, res, next) {
  try {
    const data = await getFormatBreakdown();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function platformSummary(req, res, next) {
  try {
    const data = await getPlatformSummary();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

module.exports = { topTopics, scoresByTopic, userTrend, formatBreakdown, platformSummary };
