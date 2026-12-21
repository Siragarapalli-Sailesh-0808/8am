import assert from "node:assert/strict";
import test from "node:test";
import { FEATURE_MODULES, FEATURE_MODULES_LIST } from "../src/lib/features.ts";

test("feature modules have unique ids and required copy", () => {
  const ids = FEATURE_MODULES.map((featureModule) => featureModule.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(FEATURE_MODULES.length, 10);

  for (const featureModule of FEATURE_MODULES) {
    assert.ok(featureModule.title);
    assert.ok(featureModule.description);
    assert.ok(featureModule.heroTitle);
    assert.ok(featureModule.features.length > 0);
  }
});

test("feature module list includes every module title", () => {
  for (const featureModule of FEATURE_MODULES) {
    assert.match(FEATURE_MODULES_LIST, new RegExp(featureModule.title));
  }
});
