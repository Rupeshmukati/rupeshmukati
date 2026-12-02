const express = require("express");
const path = require("path");
const cors = require("cors");

if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const app = express();
app.set("trust proxy", 1);

// DB
require("./config/dbConfig");

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN
      ? process.env.ALLOWED_ORIGIN.split(",").map((origin) => origin.trim())
      : true,
  }),
);

// --- UPDATE: Sirf ek baar static folder define karein aur path.join use karein ---
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API routes - Is line ko API call handle karne ke liye yahan hona chahiye
app.use("/api/portfolio", require("./routes/portfolioRoute")); //
app.use("/api/chat", require("./routes/chatRoute"));

// Serve React build (PRODUCTION)
if (process.env.NODE_ENV === "production") {
  const buildPath = path.join(__dirname, "client", "build");

  app.use((req, res, next) => {
    if (req.path === "/" || req.path.endsWith(".html")) {
      res.set("Cache-Control", "no-cache");
    }
    next();
  });

  app.use(express.static(buildPath));

  // 🔥 FIXED ROUTE: Isse hamesha API routes ke NICHE rakhein
  app.get("*", (req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
