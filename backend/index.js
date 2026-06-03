require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const generateRoute   = require("./routes/generate");
const authRoutes      = require("./routes/authRoutes");
const contentRoutes   = require("./routes/contentRoutes");
const quizRoutes      = require("./routes/quizRoutes");
const progressRoutes  = require("./routes/progressRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use("/audio", express.static(path.join(__dirname, "public/audio")));
app.use("/video", express.static(path.join(__dirname, "public/video")));

app.use("/api", generateRoute);
app.use("/api/auth",      authRoutes);
app.use("/api/content",   contentRoutes);
app.use("/api/quiz",      quizRoutes);
app.use("/api/progress",  progressRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "Explainix API", version: "2.0.0" });
});

app.use((err, req, res, next) => {
  console.error("[ERROR]", err.message);
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Explainix API running on http://localhost:${PORT}`);
});
