import { test } from "node:test";
import assert from "node:assert/strict";
import { showrooms } from "./showrooms.ts";

test("Arcore uses its own landing and the supplied booking calendar", () => {
  assert.equal(showrooms.arcore.path, "/showroom-arcore");
  assert.equal(showrooms.arcore.calendarUrl, "https://app.ediliziaincloud.com/prenota/arcore");
});

test("Meda uses a separate landing and its own booking calendar", () => {
  assert.equal(showrooms.meda.path, "/showroom-meda");
  assert.equal(showrooms.meda.calendarUrl, "https://app.ediliziaincloud.com/prenota/meda");
  assert.notEqual(showrooms.meda.path, showrooms.arcore.path);
});

test("neither showroom reuses or guesses the other's calendar", () => {
  assert.notEqual(showrooms.meda.calendarUrl, showrooms.arcore.calendarUrl);
  for (const id of ["meda", "arcore"]) {
    assert.ok(
      showrooms[id].calendarUrl?.endsWith(`/${id}`),
      `il calendario di ${id} deve puntare al proprio showroom`,
    );
  }
});
