export default {
    logLevel: process.env.LOG_LEVEL || "info",
    logDir: process.env.LOG_DIR || "./logs",
    port: process.env.PORT || 3000,
    db: {
        host: process.env.DB_HOST || "localhost",
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'ticket_support',
        connectionLimit: 10
    }
};