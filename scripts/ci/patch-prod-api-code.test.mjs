import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./patch-prod-api-code.mjs", import.meta.url));

describe("patch-prod-api-code", () => {
  it("replaces only the live ApiFunction code key", () => {
    const dir = mkdtempSync(join(tmpdir(), "api-code-"));
    const wrapper = join(dir, "wrapper.json");
    const out = join(dir, "template.json");
    writeFileSync(
      wrapper,
      JSON.stringify({
        TemplateBody: JSON.stringify({
          Resources: {
            ApiFunction: {
              Type: "AWS::Lambda::Function",
              Properties: {
                FunctionName: "hr-ecom-api-prod",
                Code: { S3Bucket: "deploy-bucket", S3Key: "old.zip", S3ObjectVersion: "abc" },
                Environment: { Variables: { STRIPE_SECRET_KEY: "leave-me" } },
              },
            },
          },
        }),
      })
    );
    const result = spawnSync(process.execPath, [script, wrapper, out, "hr-ecom/new.zip"], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, "deploy-bucket\n");
    const template = JSON.parse(readFileSync(out, "utf8"));
    assert.deepEqual(template.Resources.ApiFunction.Properties.Code, {
      S3Bucket: "deploy-bucket",
      S3Key: "hr-ecom/new.zip",
    });
    assert.equal(template.Resources.ApiFunction.Properties.Environment.Variables.STRIPE_SECRET_KEY, "leave-me");
  });
});
