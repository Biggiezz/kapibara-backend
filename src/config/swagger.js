import fs from "node:fs";
import path from "node:path";
import swaggerUi from "swagger-ui-express";
import YAML from "yaml";
import { env } from "./env.js";
import { generateOpenApiDocument } from "./openapi.registry.js";

const openApiPath = path.resolve(process.cwd(), "openapi", "openapi.yaml");

/**
 * Load OpenAPI specification from file if available, otherwise generate from registry.
 * @returns {{ rawYaml: string, spec: Record<string, unknown> }}
 */
const loadOpenApiSpec = () => {
  let spec;

  if (fs.existsSync(openApiPath)) {
    const rawYaml = fs.readFileSync(openApiPath, "utf8");
    spec = YAML.parse(rawYaml);
  } else {
    spec = generateOpenApiDocument(env.PORT, env.NODE_ENV);
  }

  spec.servers = [
    {
      url: `http://localhost:${env.PORT}`,
      description: `${env.NODE_ENV} server`,
    },
  ];

  return { rawYaml: YAML.stringify(spec), spec };
};

/**
 * Configure Swagger UI and OpenAPI JSON/YAML endpoints on the Express app.
 * @param {import('express').Express} app
 * @returns {void}
 */
export const setupSwagger = (app) => {
  const { rawYaml, spec } = loadOpenApiSpec();

  const swaggerUiOptions = {
    customCssUrl:
      "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css",
    customJs: [
      "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js",
      "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-standalone-preset.js",
    ],
  };

  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(spec, swaggerUiOptions),
  );

  app.get("/openapi.json", (_req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.status(200).json(spec);
  });

  app.get("/openapi.yaml", (_req, res) => {
    res.setHeader("Content-Type", "application/yaml");
    res.status(200).send(rawYaml);
  });
};
