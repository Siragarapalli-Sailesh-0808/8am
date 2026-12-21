import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { FEATURE_MODULES } from "../src/lib/features.ts";

const root = process.cwd();

test("homepage declares a canonical URL", async () => {
  const source = await readFile(path.join(root, "src/app/page.tsx"), "utf8");
  assert.match(source, /canonical:\s*"\/"/);
});

test("feature module pages declare canonical URLs", async () => {
  const source = await readFile(
    path.join(root, "src/app/features/[group]/page.tsx"),
    "utf8",
  );
  assert.match(source, /canonical:\s*`\/features\/\$\{featureModule\.id\}`/);
  assert.ok(FEATURE_MODULES.every((featureModule) => featureModule.id));
});

test("primary pages expose a skip-link target", async () => {
  const pages = [
    "src/app/page.tsx",
    "src/app/institutions/page.tsx",
    "src/app/parents/page.tsx",
    "src/app/features/page.tsx",
    "src/app/features/[group]/page.tsx",
    "src/app/company/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/demo/page.tsx",
    "src/app/privacy/page.tsx",
    "src/app/terms/page.tsx",
    "src/app/not-found.tsx",
    "src/app/error.tsx",
    "src/app/loading.tsx",
  ];

  for (const page of pages) {
    const source = await readFile(path.join(root, page), "utf8");
    assert.match(source, /id="main-content"/);
    assert.match(source, /tabIndex=\{-1\}/);
  }
});
