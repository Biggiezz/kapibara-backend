import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { setupSwagger } from "./config/swagger.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import healthRoutes from "./modules/health/health.routes.js";

/**
 * Create and configure the Express application.
 * @returns {import('express').Express}
 */
export const createApp = () => {
  const app = express();

  app.use(
    helmet({
      contentSecurityPolicy: false,
    }),
  );
  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true,
    }),
  );
  app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  setupSwagger(app);

  app.get("/", (_req, res) => {
    res.redirect("/api-docs");
  });

  app.use("/api/v1/health", healthRoutes);

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
};
