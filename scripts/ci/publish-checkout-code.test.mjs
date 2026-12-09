import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const workflow = readFileSync(
  fileURLToPath(new URL("../../.github/workflows/publish-checkout-code.yml", import.meta.url)),
  "utf8"
);

describe("publish checkout code", () => {
  it("updates only the live checkout function code", () => {
    assert.match(workflow, /FUNCTION_NAME="hr-ecom-api-prod"/);
    assert.match(workflow, /--function-name "\$FUNCTION_NAME"/);
    assert.equal(workflow.includes("update-function-configuration"), false);
    assert.equal(workflow.includes("execute-change-set"), false);
    assert.match(workflow, /role\/hr-ecom-prod-cloudformation-exec/);
    assert.equal(workflow.toLowerCase().includes("cognito"), false);
    assert.match(workflow, /28 August 2026/);
  });
});
