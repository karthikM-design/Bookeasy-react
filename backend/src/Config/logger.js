// backend/src/Config/logger.js
import { createLogger, format, transports } from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import fs from "fs";
import path from "path";

const logDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });

const createFileTransport = (filename, level) =>
  new DailyRotateFile({
    dirname: logDir,
    filename,
    datePattern: "YYYY-MM-DD",
    level,
    zippedArchive: false,
    maxSize: "20m",
    maxFiles: "14d",
  });

const commonFormat = format.combine(
  format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  format.errors({ stack: true }),
  format.json()
);

// backend logger
export const backendLogger = createLogger({
  level: "info", // 👈 now captures info, warn, error
  format: commonFormat,
  transports: [
    createFileTransport("backend-error-%DATE%.log"), // only error to this file
    
    new transports.Console({
      format: format.combine(format.colorize(), format.simple()),
    }),
  ],
});

// frontend logger
export const frontendLogger = createLogger({
  level: "info", // 👈 same here
  format: commonFormat,
  transports: [
    createFileTransport("frontend-error-%DATE%.log"),
    
    new transports.Console({
      format: format.combine(format.colorize(), format.simple()),
    }),
  ],
});