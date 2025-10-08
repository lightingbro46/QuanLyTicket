import winston from "winston";
import "winston-daily-rotate-file";
import fs from "fs";
import path from "path";
import config from "../config";

if (!fs.existsSync(config.logDir)) fs.mkdirSync(config.logDir);

const dailyRotateTransport = new winston.transports.DailyRotateFile({
    filename: path.join(config.logDir, 'combined-%DATE%.log'),
    datePattern: 'YYYY-MM-DD',
    maxSize: '20m',
    maxFiles: '14d',
    zippedArchive: true,
    level: 'info',
});

const errorTransport = new winston.transports.File({
    filename: path.join(config.logDir, 'error.log'),
    level: 'error',
});

const consoleTransport = new winston.transports.Console({
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
    ),
});

const logger = winston.createLogger({
    level: config.logLevel,
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.printf(({ timestamp, level, message }) => {
            return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
        })
    ),
    transports: [consoleTransport, dailyRotateTransport, errorTransport],
});

export default logger;