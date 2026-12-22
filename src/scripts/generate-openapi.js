import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { generateOpenApiDocument } from "../config/openapi.registry.js";

const outputDir = path.resolve(process.cwd(), "openapi");
const yamlPath = path.join(outputDir, "openapi.yaml");
const jsonPath = path.join(outputDir, "openapi.json");

fs.mkdirSync(outputDir, { recursive: true });

const doc = generateOpenApiDocument();
fs.writeFileSync(yamlPath, YAML.stringify(doc), "utf8");
fs.writeFileSync(jsonPath, JSON.stringify(doc, null, 2), "utf8");

console.log(`✅ Generated OpenAPI spec at:\n  - ${yamlPath}\n  - ${jsonPath}`);
