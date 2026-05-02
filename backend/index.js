require("dotenv").config();

const express = require("express");
const cors = require("cors");

const generateRoute    = require("./routes/generate");      // keep for frontend compatibility
const authRoutes       = require("./routes/authRoutes");
const contentRoutes    = require("./routes/contentRoutes");
const quizRoutes       = require("./routes/quizRoutes");
const progressRoutes   = require("./routes/progressRoutes");
const analyticsRoutes  = require("./routes/analyticsRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Legacy route (kept so the existing frontend doesn't break)
app.use("/api", generateRoute);

// Auth (public)
app.use("/api/auth",      authRoutes);

// Protected content, quiz, progress
app.use("/api/content",   contentRoutes);
app.use("/api/quiz",      quizRoutes);
app.use("/api/progress",  progressRoutes);

// Analytics (mix of public + one protected endpoint)
app.use("/api/analytics", analyticsRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "Explainix API", version: "2.0.0" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("[ERROR]", err.message);
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Explainix API running on http://localhost:${PORT}`);
});
