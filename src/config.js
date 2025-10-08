export default {
    logLevel: process.env.LOG_LEVEL || "info",
    logDir: process.env.LOG_DIR || "./logs",
    port: process.env.PORT || 3000,
};