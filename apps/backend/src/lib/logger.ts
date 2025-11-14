import pino from "pino";
import config from "config";

const logger = pino(
  { level: config.get("logger.level") },
  pino.transport({
    target: "@axiomhq/pino",
    options: {
      dataset: config.get("logger.dataset"),
      token: config.get("logger.token"),
    },
  })
);
export { logger };
