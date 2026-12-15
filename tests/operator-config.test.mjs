import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveOperator, operatorNameProblem, OPERATOR_PLACEHOLDER } from "../src/lib/site-config.js";

const prod = { NODE_ENV: "production" };
const preview = { NODE_ENV: "production", VERCEL_ENV: "preview" };
const dev = { NODE_ENV: "development" };

test("a real legal name is accepted everywhere and trimmed", () => {
  for (const env of [prod, preview, dev]) {
    const r = resolveOperator({ ...env, NEXT_PUBLIC_OPERATOR_LEGAL_NAME: "  Fixture Operator LLC " });
    assert.deepEqual(r, { name: "Fixture Operator LLC", isPlaceholder: false });
  }
});

for (const [label, value] of [
  ["unset", undefined],
  ["empty", ""],
  ["whitespace", "   "],
  ["the placeholder itself", OPERATOR_PLACEHOLDER],
  ["angle brackets", "<Your Company>"],
  ["TBD", "TBD"],
  ["todo", "todo: fill in"],
  ["one character", "X"],
  ["too long", "A".repeat(121)],
]) {
  test(`production build FAILS for ${label}`, () => {
    assert.throws(
      () => resolveOperator({ ...prod, NEXT_PUBLIC_OPERATOR_LEGAL_NAME: value }),
      /NEXT_PUBLIC_OPERATOR_LEGAL_NAME/
    );
  });
  test(`vercel preview shows the marked placeholder (not a made-up name) for ${label}`, () => {
    const r = resolveOperator({ ...preview, NEXT_PUBLIC_OPERATOR_LEGAL_NAME: value });
    assert.deepEqual(r, { name: OPERATOR_PLACEHOLDER, isPlaceholder: true });
  });
}

test("VERCEL_ENV=production without a name fails even if NODE_ENV is unusual", () => {
  assert.throws(() => resolveOperator({ NODE_ENV: "production", VERCEL_ENV: "production" }), /production builds refuse/);
});

test("operatorNameProblem gives reasons", () => {
  assert.equal(operatorNameProblem("Fixture Operator LLC"), null);
  assert.match(operatorNameProblem(undefined), /not set/);
  assert.match(operatorNameProblem("[x]"), /placeholder/);
});
