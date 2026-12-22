import { Router } from "express";
import { getDatabaseStatus } from "../../config/database.js";
import { ApiResponse } from "../../utils/ApiResponse.js";

const router = Router();

router.get("/", (_req, res) => {
  const dbStatus = getDatabaseStatus();
  const isHealthy = dbStatus === "connected";
  const statusCode = isHealthy ? 200 : 503;

  res.status(statusCode).json(
    new ApiResponse(
      isHealthy
        ? "Kapibara Backend is running"
        : "Kapibara Backend is degraded",
      {
        server: "healthy",
        database: dbStatus,
      },
      isHealthy,
    ),
  );
});

export default router;
