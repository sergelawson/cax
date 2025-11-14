import { Hono } from "hono";
import "dotenv/config";
import { logger as pino } from "./lib/logger";
import { pinoLogger } from "hono-pino";

const app = new Hono();

app.use(pinoLogger({ pino: pino }));

app.get("/", (c) => c.text("Hello from Backend!"));

export default app;
