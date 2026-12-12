import { test } from "node:test";
import assert from "node:assert/strict";
import { showroomOffers } from "./showroom-offers.ts";

test("Selected sofas have a maximum discount of 50 percent", () => {
  assert.equal(showroomOffers.selectedSofasDiscount, 50);
});

test("Ready-delivery sofas have a maximum discount of 70 percent", () => {
  assert.equal(showroomOffers.readyDeliveryDiscount, 70);
});

test("Showrooms are open on Saturday and Sunday from 10 to 19", () => {
  assert.ok(showroomOffers.openingDays.includes(6));
  assert.ok(showroomOffers.openingDays.includes(0));
  assert.equal(showroomOffers.opensAt, "10:00");
  assert.equal(showroomOffers.closesAt, "19:00");
});