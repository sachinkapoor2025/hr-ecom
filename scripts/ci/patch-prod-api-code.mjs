import { readFileSync, writeFileSync } from "node:fs";

const wrapperPath = process.argv[2];
const templatePath = process.argv[3];
const nextKey = process.argv[4];

if (!wrapperPath || !templatePath || !nextKey || nextKey.includes("..") || nextKey.startsWith("/")) {
  console.error("Usage: patch-prod-api-code.mjs <get-template.json> <template-out.json> <s3-key>");
  process.exit(1);
}

const wrapper = JSON.parse(readFileSync(wrapperPath, "utf8"));
let template = wrapper.TemplateBody ?? wrapper;
if (typeof template === "string") {
  const trimmed = template.trim();
  if (!trimmed.startsWith("{")) {
    console.error("Processed template is not JSON.");
    process.exit(1);
  }
  template = JSON.parse(trimmed);
}

const code = template?.Resources?.ApiFunction?.Properties?.Code;
if (!code || typeof code.S3Bucket !== "string" || typeof code.S3Key !== "string") {
  console.error("ApiFunction code is not an S3 object.");
  process.exit(1);
}

const bucket = code.S3Bucket;
code.S3Key = nextKey;
delete code.S3ObjectVersion;
writeFileSync(templatePath, JSON.stringify(template));
process.stdout.write(`${bucket}\n`);
