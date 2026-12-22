import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const yamlPath = path.resolve(process.cwd(), "openapi", "openapi.yaml");

if (!fs.existsSync(yamlPath)) {
  console.error(
    "❌ openapi/openapi.yaml not found. Run `npm run openapi:generate` first.",
  );
  process.exit(1);
}

const raw = fs.readFileSync(yamlPath, "utf8");
const doc = YAML.parse(raw);

const errors = [];
if (!doc || typeof doc !== "object") {
  errors.push("OpenAPI document is not a valid object.");
} else {
  if (!doc.openapi || !String(doc.openapi).startsWith("3.")) {
    errors.push(`Invalid or missing "openapi" version: ${doc.openapi}`);
  }
  if (!doc.info || !doc.info.title || !doc.info.version) {
    errors.push('Missing required "info.title" or "info.version".');
  }
  if (
    !doc.paths ||
    typeof doc.paths !== "object" ||
    Object.keys(doc.paths).length === 0
  ) {
    errors.push('Missing or empty "paths" object.');
  }
}

if (errors.length > 0) {
  console.error("❌ OpenAPI validation failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `✅ OpenAPI specification is valid (OpenAPI ${doc.openapi}, ${Object.keys(doc.paths).length} path(s)).`,
);
