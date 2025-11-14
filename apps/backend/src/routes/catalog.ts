import { Hono } from "hono";

const route = new Hono();

route.get("/catalog", (c) => c.text("Hello from Backend!"));

export { route as catalogRoute };
