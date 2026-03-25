import test from "node:test";
import assert from "node:assert/strict";

import {
  createAffiliateRegistry,
  setAffiliateLink,
  getAffiliateLink,
  resolveAffiliateUrl,
  filterAffiliateLinksByCategory,
  filterAffiliateLinksByTag,
  deactivateAffiliateLink,
  hasAffiliateLink,
  removeAffiliateLink
} from "../src/index.js";

test("creates a registry and resolves a link", () => {
  const registry = createAffiliateRegistry([
    {
      key: "booking",
      name: "Booking.com",
      url: "https://example.com/booking",
      category: "travel",
      tags: ["hotels"],
      active: true
    }
  ]);

  assert.equal(resolveAffiliateUrl(registry, "booking"), "https://example.com/booking");
});

test("adds and retrieves a link", () => {
  const registry = createAffiliateRegistry();

  setAffiliateLink(registry, "nomads", {
    name: "Nomad Insurance",
    url: "https://example.com/nomads",
    category: "insurance",
    tags: ["travel", "insurance"]
  });

  const entry = getAffiliateLink(registry, "nomads");
  assert.equal(entry.name, "Nomad Insurance");
  assert.deepEqual(entry.tags, ["travel", "insurance"]);
});

test("filters by category and tag", () => {
  const registry = createAffiliateRegistry([
    {
      key: "booking",
      name: "Booking.com",
      url: "https://example.com/booking",
      category: "travel",
      tags: ["hotels"],
      active: true
    },
    {
      key: "worldnomads",
      name: "World Nomads",
      url: "https://example.com/worldnomads",
      category: "insurance",
      tags: ["travel", "insurance"],
      active: true
    }
  ]);

  assert.equal(filterAffiliateLinksByCategory(registry, "travel").length, 1);
  assert.equal(filterAffiliateLinksByTag(registry, "travel").length, 1);
});

test("inactive links cannot be resolved unless explicitly allowed", () => {
  const registry = createAffiliateRegistry([
    {
      key: "gear",
      name: "Gear Shop",
      url: "https://example.com/gear",
      category: "gear",
      tags: ["equipment"],
      active: true
    }
  ]);

  deactivateAffiliateLink(registry, "gear");

  assert.throws(() => resolveAffiliateUrl(registry, "gear"));
  assert.equal(resolveAffiliateUrl(registry, "gear", { allowInactive: true }), "https://example.com/gear");
});

test("supports presence check and removal", () => {
  const registry = createAffiliateRegistry([
    {
      key: "booking",
      name: "Booking.com",
      url: "https://example.com/booking",
      category: "travel",
      tags: [],
      active: true
    }
  ]);

  assert.equal(hasAffiliateLink(registry, "booking"), true);
  assert.equal(removeAffiliateLink(registry, "booking"), true);
  assert.equal(hasAffiliateLink(registry, "booking"), false);
});
