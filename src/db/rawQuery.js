import mariadb from "mariadb";
import config from "../config";
import { getAsyncLogger } from '../logger/asyncLogger';

const log = getAsyncLogger('MariaDB', 'rawQuery');

const pool = mariadb.createPool({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database,
    connectionLimit: config.db.connectionLimit
});

export async function rawQuery(sql, params = []) {
  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(sql, params);
    log.debug(`Executed SQL: ${sql}`);
    return result;
  } catch (err) {
    log.error(`DB error: ${err.message}`);
    throw err;
  } finally {
    if (conn) conn.release();
  }
}