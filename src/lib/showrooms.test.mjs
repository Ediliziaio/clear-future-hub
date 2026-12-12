import { test } from "node:test";
import assert from "node:assert/strict";
import { showrooms } from "./showrooms.ts";

test("Arcore uses its own landing and the supplied booking calendar", () => {
  assert.equal(showrooms.arcore.path, "/showroom-arcore");
  assert.equal(showrooms.arcore.calendarUrl, "https://app.ediliziaincloud.com/prenota/arcore");
});

test("Meda uses a separate landing and does not reuse or guess the Arcore calendar", () => {
  assert.equal(showrooms.meda.path, "/showroom-meda");
  assert.equal(showrooms.meda.calendarUrl, null);
  assert.notEqual(showrooms.meda.path, showrooms.arcore.path);
});