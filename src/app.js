import express from "express";
import routes from "./routes";
import { runWithRequestContext } from "./logger/requestContext";
import { getLogger } from "./logger/contextLogger";
import morgan from "morgan";
import config from "./config";

const app = express();
const log = getLogger("App");

app.use(express.json());
app.use(runWithRequestContext);

// HTTP request log → Winston
const stream = { write: (msg) => log.func("http").info(msg.trim()) };
app.use(morgan('combined', { stream }));

app.use("/", routes);

// Global error handler
app.use((err, req, res, next) => {
    log.error(`Unhandled error: ${err.message}`);
    res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = config.port;
app.listen(PORT, () => {
  log.info(`Server started on port ${PORT}`);
});
