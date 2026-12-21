import assert from "node:assert/strict";
import test from "node:test";
import { getHashTargetId } from "../src/lib/hashScroll.ts";

test("getHashTargetId strips the hash prefix", () => {
  assert.equal(getHashTargetId("#what-is-8am"), "what-is-8am");
});

test("getHashTargetId decodes encoded ids", () => {
  assert.equal(getHashTargetId("#institution-roles"), "institution-roles");
  assert.equal(getHashTargetId("#parent%20info"), "parent info");
});

test("getHashTargetId returns null for empty hashes", () => {
  assert.equal(getHashTargetId("#"), null);
  assert.equal(getHashTargetId(""), null);
});
