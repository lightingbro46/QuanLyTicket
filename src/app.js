import express from "express";
import morgan from "morgan";
import routes from "./routes";
import { runWithRequestContext } from "./logger/requestContext";
import { getAsyncLogger } from "./logger/asyncLogger";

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

export default app;