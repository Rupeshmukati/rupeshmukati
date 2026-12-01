const router = require("express").Router();
const rateLimit = require("express-rate-limit");
const { generatePortfolioResponse } = require("../services/aiPortfolioService");

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many chat requests. Please wait a minute and try again.",
  },
});

router.post("/", chatLimiter, async (req, res) => {
  try {
    const message =
      typeof req.body?.message === "string" ? req.body.message.trim() : "";
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!message) {
      return res.status(400).send({
        success: false,
        message: "Please enter a message.",
      });
    }

    if (message.length > 2000) {
      return res.status(400).send({
        success: false,
        message: "Please keep your message under 2,000 characters.",
      });
    }

    const result = await generatePortfolioResponse(message, history);
    return res.status(result.success ? 200 : 503).send(result);
  } catch (error) {
    console.error("Chat route error:", error.message);
    return res.status(500).send({
      success: false,
      message: "The assistant is temporarily unavailable. Please try again.",
    });
  }
});

module.exports = router;
