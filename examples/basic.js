import {
  createAffiliateRegistry,
  setAffiliateLink,
  resolveAffiliateUrl,
  listAffiliateLinks
} from "../src/index.js";

const registry = createAffiliateRegistry([
  {
    key: "booking",
    name: "Booking.com",
    url: "https://example.com/booking-affiliate",
    category: "travel",
    tags: ["hotels", "accommodation"],
    active: true
  }
]);

setAffiliateLink(registry, "safetywing", {
  name: "SafetyWing",
  url: "https://example.com/safetywing-affiliate",
  category: "insurance",
  tags: ["travel", "insurance"],
  active: true
});

console.log(resolveAffiliateUrl(registry, "booking"));
console.log(listAffiliateLinks(registry));
