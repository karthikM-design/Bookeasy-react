// backend/src/routes/logRoute.js
import express from "express";
import { backendLogger, frontendLogger } from "../Config/logger.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { level = "error", message, stack, source } = req.body;

  if (!message) return res.status(400).json({ error: "Message is required" });

  if (source === "frontend") {
    frontendLogger.log({ level, message, stack });
  } else {
    backendLogger.log({ level, message, stack });
  }

  res.json({ success: true });
});

export default router;
