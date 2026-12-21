import assert from "node:assert/strict";
import test from "node:test";
import { EMAIL, PHONE_NUMBER, SITE_URL, whatsappLink } from "../src/lib/site.ts";

test("site constants are production-ready values", () => {
  assert.match(SITE_URL, /^https:\/\//);
  assert.match(EMAIL, /@/);
  assert.match(PHONE_NUMBER, /^\+\d+$/);
});

test("whatsappLink encodes optional message text", () => {
  assert.equal(whatsappLink(), "https://wa.me/918374054499");
  assert.equal(
    whatsappLink("Hello 8am"),
    "https://wa.me/918374054499?text=Hello%208am",
  );
});
