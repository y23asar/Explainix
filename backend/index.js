const express = require("express");
const cors = require("cors");

const generateRoute = require("./routes/generate");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", generateRoute);

// Health check
app.get("/", (req, res) => {
  res.send("Explainix Backend is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
