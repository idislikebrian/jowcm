import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(new URL("..", import.meta.url).pathname);
const page = fs.readFileSync(path.join(root, "src/app/page.js"), "utf8");
const client = fs.readFileSync(path.join(root, "src/app/HomePageClient.js"), "utf8");

test("server page passes resolved public identity and policy config into the client boundary", () => {
  assert.match(page, /resolveOperator\(process\.env\)/);
  assert.match(page, /resolvePolicyRelease\(process\.env\)/);
  assert.match(page, /<HomePageClient\s+operatorName=\{operator\.name\}/s);
  assert.match(page, /policyDateNotice=\{policyRelease\.notice\}/s);
});

test("hydrated homepage renders the passed operator and policy values without client env reads", () => {
  assert.doesNotMatch(client, /from ["']@\/lib\/site-config["']/);
  assert.match(client, /function HomePageClient\(\{[\s\S]*operatorName,[\s\S]*policyDateNotice,[\s\S]*\}\)/);
  assert.match(client, /Operated by \{operatorName\}/);
  assert.match(client, /data-operator-name=\{operatorName\}/);
  assert.match(client, /data-policy-date-notice=\{policyDateNotice\}/);
});
