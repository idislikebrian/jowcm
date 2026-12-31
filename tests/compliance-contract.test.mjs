// Verifies the BUILT website against compliance/contract.json, which is generated from the backend's real code
// (jowcm-be: compliance/contract.json). Run after `next build`:  npm run build && npm run verify:compliance
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import {
  CONSENT_SCRIPT_TEXT, SAMPLE_CONFIRMATION, STREAK_RULES, MAX_RECORDING_SECONDS, HOTLINE_DISPLAY,
  NO_SHARING_STATEMENT, POLICY_DATE_NOTICE, POLICY_IS_DRAFT, SERVICE_PROVIDER_STATEMENT, SMS_AVAILABILITY,
} from "../src/lib/site-config.js";

const contract = JSON.parse(readFileSync(new URL("../compliance/contract.json", import.meta.url), "utf8"));
const appDir = new URL("../.next/server/app/", import.meta.url);
const text = (route) => {
  const f = new URL(`${route}.html`, appDir);
  assert.ok(existsSync(f), `built page missing: ${route} (run npm run build first)`);
  // strip tags, decode the entities React emits, collapse whitespace
  return readFileSync(f, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&ldquo;|&rdquo;|&#8220;|&#8221;/g, '"')
    .replace(/\s+/g, " ");
};
const norm = (s) => s.replace(/\s+/g, " ").trim();

test("site-config constants equal the backend contract", () => {
  assert.equal(CONSENT_SCRIPT_TEXT, contract.consent.scriptText);
  assert.equal(SAMPLE_CONFIRMATION, contract.sms.sampleBody);
  assert.equal(MAX_RECORDING_SECONDS, contract.recording.maxSeconds);
  assert.equal(contract.streak.incrementAfterHours, 24);
  assert.equal(contract.streak.resetAtHours, 48);
});

test("contract.json is internally consistent", () => {
  assert.equal(contract.consent.scriptText, `${contract.consent.disclosureText} ${contract.consent.promptText}`);
  assert.ok(contract.sms.sampleBody.length <= contract.sms.singleSegmentMaxChars);
  assert.ok(contract.sms.sampleBody.includes(contract.sms.ratesPhrase));
});

test("/sms publishes the live opt-in flow with the exact script and sample text", () => {
  const t = text("sms");
  assert.ok(t.includes("Before the recording tone, the hotline plays this message:"));
  assert.ok(t.includes(norm(CONSENT_SCRIPT_TEXT)), "exact backend consent script missing from /sms");
  assert.ok(t.includes(norm(SAMPLE_CONFIRMATION)), "exact sample confirmation missing from /sms");
  assert.match(t, /Press 1 to get the text\. That's your consent, and it covers that one call\./);
  assert.match(t, /Press 2 ?, any other key, or just wait, and no text is sent\./);
  assert.ok(t.includes("Either way, you can still leave your voicemail."));
  assert.ok(t.includes("You get at most one text per call where you pressed 1."));
  for (const field of ["call ID", "your phone number", "the key you pressed", "the time", "the version and exact wording of the message you heard"]) {
    assert.ok(t.includes(field), `consent record field missing: ${field}`);
  }
});

test("/sms documents STOP, HELP and START (and that START does not opt you in)", () => {
  const t = text("sms");
  for (const k of [contract.sms.optOutKeyword, contract.sms.helpKeyword, contract.sms.resumeKeyword]) {
    assert.ok(new RegExp(`[Rr]eply ${k}\\b`).test(t), `/sms does not tell users to reply ${k}`);
  }
  assert.match(t, /START only lifts the block\. You still choose texts call by call by pressing 1\./);
});

test("/terms documents START and that pressing 1 is the only opt-in", () => {
  const t = text("terms");
  assert.match(t, /Pressing 1 during a call is the only way to opt in, and it covers that call only\./);
  assert.match(t, /Reply STOP to opt out, HELP for help, or START after STOP to allow texts again\./);
});

test("home, terms and privacy state the shared texting availability line", () => {
  for (const route of ["index", "terms", "privacy"]) {
    assert.ok(text(route).includes(SMS_AVAILABILITY), `${route}: SMS_AVAILABILITY missing`);
  }
});

test("mobile opt-in no-sharing statement is on /sms and /terms", () => {
  for (const route of ["sms", "terms"]) {
    assert.ok(text(route).includes(NO_SHARING_STATEMENT), `${route}: no-sharing statement missing`);
  }
});

test("no page or FAQ still describes texting as interim, unavailable or planned", () => {
  const stale = /interim|currently unavailable|temporarily unavailable|not available during|post-approval|A2P approval|future release|while confirmations are disabled/i;
  for (const route of ["index", "sms", "terms", "privacy"]) assert.doesNotMatch(text(route), stale, `${route}: stale texting copy`);
  // Not in the prerendered HTML (opened on demand), so check their source.
  for (const f of ["FAQ.js", "Info.js"]) {
    assert.doesNotMatch(readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8"), stale, `${f}: stale texting copy`);
  }
});

test("/sms explains the streak thresholds from the contract (24 and 48 hours)", () => {
  const t = text("sms");
  assert.ok(t.includes(`${contract.streak.incrementAfterHours} hours`));
  assert.ok(t.includes(`${contract.streak.resetAtHours} hours`));
  for (const rule of STREAK_RULES) assert.ok(t.includes(norm(rule)), `streak rule missing: ${rule}`);
});

test("preview policy pages identify unpublished drafts and never claim an effective date", () => {
  assert.equal(POLICY_IS_DRAFT, true);
  assert.equal(POLICY_DATE_NOTICE, "Draft policy — not effective. The effective date will be set when this revision is publicly released.");
  for (const route of ["terms", "privacy"]) {
    const t = text(route);
    assert.ok(t.includes(POLICY_DATE_NOTICE), `${route}: draft policy notice missing`);
    assert.doesNotMatch(t, /Effective Date:\s*(December|January|February|March|April|May|June|July|August|September|October|November)/);
  }
});

test("provider disclosure distinguishes third parties from self-hosted components", () => {
  assert.match(SERVICE_PROVIDER_STATEMENT, /Twilio and Vercel are third-party service providers/);
  assert.match(SERVICE_PROVIDER_STATEMENT, /PostgreSQL and AzuraCast are self-hosted software components operated by JOWCM/);
  assert.match(text("privacy"), /not third-party vendors/);
});

test("one text per call, rates and one-per-call frequency are stated", () => {
  const t = text("sms");
  assert.match(t, /Message frequency: one text per call where you opt in\./);
  assert.ok(t.includes("Message and data rates may apply"));
  assert.equal(contract.sms.textsPerCall, 1);
});

test("hotline number shown on the home page is the real one", () => {
  assert.ok(text("index").includes(HOTLINE_DISPLAY));
});

test("any recording length a page states equals the limit the hotline enforces", () => {
  const stated = [];
  for (const route of ["index", "sms", "terms", "privacy"]) {
    for (const m of text(route).matchAll(/(\d+)[- ]second/g)) stated.push([route, Number(m[1])]);
  }
  for (const m of readFileSync(new URL("../src/components/FAQ.js", import.meta.url), "utf8").matchAll(/(\d+)[- ]second/g)) {
    stated.push(["FAQ.js (not currently mounted)", Number(m[1])]);
  }
  for (const [where, n] of stated) assert.equal(n, contract.recording.maxSeconds, `${where} states ${n}s`);
});

test("no page makes a retention promise (owner has not decided one)", () => {
  for (const route of ["index", "sms", "terms", "privacy"]) {
    const t = text(route);
    assert.doesNotMatch(t, /\b(delete[sd]? (them|it|your \w+) after|retain(ed)? for|kept for|stored for|permanently (archived|stored))\b/i, `${route}: retention-style promise found`);
    assert.doesNotMatch(t, /\b\d+\s*(days|months|years)\b.*\b(delete|retain|keep)\b/i, `${route}: duration promise found`);
  }
});

test("every public page names the one configured operator, and none shows a different person as owner", () => {
  const name = process.env.NEXT_PUBLIC_OPERATOR_LEGAL_NAME;
  assert.ok(name, "run the build and this test with NEXT_PUBLIC_OPERATOR_LEGAL_NAME set to the same value");
  for (const route of ["index", "sms", "terms", "privacy"]) {
    const t = text(route);
    assert.ok(t.includes(name), `${route}: operator name missing`);
    assert.doesNotMatch(t, /OPERATOR LEGAL NAME NOT SET/, `${route}: placeholder shipped`);
  }
  for (const f of ["Footer.js", "FAQ.js"]) {
    const src = readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8");
    assert.match(src, /OPERATOR_NAME/, `${f} must use the shared operator name`);
    assert.doesNotMatch(src, /Brian Felix/, `${f} hard-codes a personal name`);
  }
});

test("this repo's contract is byte-identical to the backend's", () => {
  assert.ok(process.env.JOWCM_BE_PATH, "set JOWCM_BE_PATH to a jowcm-be checkout on the branch being released");
  const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
  assert.equal(sha(new URL("../compliance/contract.json", import.meta.url)), sha(`${process.env.JOWCM_BE_PATH}/compliance/contract.json`));
});
