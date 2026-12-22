import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
  extendZodWithOpenApi,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

const HealthDataSchema = z.object({
  server: z.string().openapi({ example: "healthy" }),
  database: z
    .enum(["connected", "disconnected", "connecting", "disconnecting"])
    .openapi({
      example: "connected",
    }),
});

const HealthResponseSchema = registry.register(
  "HealthResponse",
  z.object({
    success: z.boolean().openapi({ example: true }),
    message: z.string().openapi({ example: "Kapibara Backend is running" }),
    data: HealthDataSchema,
  }),
);

registry.registerPath({
  method: "get",
  path: "/api/v1/health",
  tags: ["Health"],
  summary: "Check server and database health",
  responses: {
    200: {
      description: "Server and database are healthy",
      content: {
        "application/json": {
          schema: HealthResponseSchema,
        },
      },
    },
    503: {
      description: "Server is running but database is not connected",
      content: {
        "application/json": {
          schema: HealthResponseSchema,
        },
      },
    },
  },
});

/**
 * Generate the OpenAPI 3.0.3 document from the registry.
 * @param {number} [port=3000]
 * @param {string} [nodeEnv='development']
 * @returns {ReturnType<OpenApiGeneratorV3['generateDocument']>}
 */
export const generateOpenApiDocument = (
  port = 3000,
  nodeEnv = "development",
) => {
  const generator = new OpenApiGeneratorV3(registry.definitions);

  return generator.generateDocument({
    openapi: "3.0.3",
    info: {
      title: "Kapibara Backend API",
      version: "1.0.0",
      description: "RESTful API for Kapibara – Social Map Network",
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: `${nodeEnv} server`,
      },
    ],
  });
};
