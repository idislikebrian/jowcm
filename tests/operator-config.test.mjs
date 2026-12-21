import { test } from "node:test";
import assert from "node:assert/strict";
import {
  resolveOperator,
  operatorNameProblem,
  OPERATOR_PLACEHOLDER,
  resolvePolicyRelease,
  POLICY_DRAFT_NOTICE,
} from "../src/lib/site-config.js";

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

test("production requires an explicit, non-placeholder policy release date", () => {
  assert.deepEqual(
    resolvePolicyRelease({ ...prod, NEXT_PUBLIC_POLICY_EFFECTIVE_DATE: "December 20, 2026" }),
    { date: "December 20, 2026", isDraft: false, notice: "Effective Date: December 20, 2026" }
  );
  for (const value of [undefined, "", "TBD", "pending publication", "[POLICY EFFECTIVE DATE NOT SET]"]) {
    assert.throws(
      () => resolvePolicyRelease({ ...prod, NEXT_PUBLIC_POLICY_EFFECTIVE_DATE: value }),
      /NEXT_PUBLIC_POLICY_EFFECTIVE_DATE/
    );
  }
});

test("production rejects calendar-invalid policy dates instead of normalizing them", () => {
  for (const value of [
    "February 29, 2027",
    "April 31, 2027",
    "2027-02-29",
    "2027-13-01",
  ]) {
    assert.throws(
      () => resolvePolicyRelease({ ...prod, NEXT_PUBLIC_POLICY_EFFECTIVE_DATE: value }),
      /NEXT_PUBLIC_POLICY_EFFECTIVE_DATE/
    );
  }
});

test("preview always identifies policies as unpublished drafts, even if a date is supplied", () => {
  const result = resolvePolicyRelease({
    ...preview,
    NEXT_PUBLIC_POLICY_EFFECTIVE_DATE: "December 15, 2026",
  });
  assert.deepEqual(result, { date: null, isDraft: true, notice: POLICY_DRAFT_NOTICE });
  assert.match(result.notice, /draft/i);
  assert.match(result.notice, /not effective/i);
});

test("development without a release date remains an explicit draft", () => {
  assert.deepEqual(resolvePolicyRelease(dev), { date: null, isDraft: true, notice: POLICY_DRAFT_NOTICE });
});
