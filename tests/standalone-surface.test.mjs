import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const packageJson = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

function trackedSourceFiles() {
  return ["src", "README.md", "docs"];
}

test("standalone frontend has no Farcaster runtime dependency", () => {
  assert.equal(packageJson.dependencies?.["@farcaster/miniapp-sdk"], undefined);
  assert.equal(existsSync(resolve(root, "src/providers/FarcasterProvider.js")), false);
  assert.equal(existsSync(resolve(root, "src/utils/miniapp.js")), false);
});

test("standalone frontend has no Mini App routes or add-action UI", () => {
  assert.equal(existsSync(resolve(root, "src/app/.well-known/farcaster.json")), false);
  assert.equal(existsSync(resolve(root, "src/app/api/miniapp")), false);
  assert.equal(existsSync(resolve(root, "src/components/MiniAppActions.js")), false);
});

test("standalone source and documentation contain no active Farcaster references", () => {
  const forbidden = /farcaster|miniapp|launch_miniapp|fc:frame|fc:miniapp/i;
  const files = [
    resolve(root, "package.json"),
    resolve(root, "src/app/layout.js"),
    resolve(root, "src/app/HomePageClient.js"),
    resolve(root, "src/components/MenuBar.js"),
    resolve(root, "src/components/DialSplash.js"),
    resolve(root, "README.md"),
  ];

  for (const file of files) {
    assert.equal(forbidden.test(readFileSync(file, "utf8")), false, `${file} retains retired integration text`);
  }

  for (const directory of trackedSourceFiles()) {
    assert.equal(existsSync(resolve(root, directory)), true);
  }
});
