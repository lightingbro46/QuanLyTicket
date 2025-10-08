import config from "./config";
import { initDB } from './db/index.js';

app.listen(config.port, async () => {
  log.info(`🚀 Server running at http://localhost:${config.port}`);
  await initDB();
});