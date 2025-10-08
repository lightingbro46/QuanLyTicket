import { Sequelize } from 'sequelize';
import { getAsyncLogger } from '../logger/asyncLogger.js';
import TicketModel from './models/Ticket.js';
import config from '../config.js';

const log = getAsyncLogger('Sequelize', 'init');

export const sequelize = new Sequelize(config.db.database, config.db.user, config.db.password, {
    host: config.db.host,
    port: config.db.port,
    dialect: "mariadb",
    logging: (msg) => log.debug(msg),
    pool: {
        max: config.db.connectionLimit,
        min: 0,
        idle: 10000,
    },
});

export const Ticket = TicketModel(sequelize);

// Kiểm tra kết nối
export async function initDB() {
  try {
    await sequelize.authenticate();
    log.info('✅ Connected to MariaDB via Sequelize');
    await sequelize.sync(); // Tự động tạo bảng nếu chưa có
    log.info('✅ Database synchronized');
  } catch (err) {
    log.error(`❌ DB connection error: ${err.message}`);
    throw err;
  }
}