export default {
  logger: {
    level: process.env.CAX_LOG_LEVEL || "info",
    dataset: process.env.AXIOM_DATASET,
    token: process.env.AXIOM_TOKEN,
  },
  database: {
    host: process.env.TURSO_DATABASE_URL,
    token: process.env.TURSO_AUTH_TOKEN,
  },
};
