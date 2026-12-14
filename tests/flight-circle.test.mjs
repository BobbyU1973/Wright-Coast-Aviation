import assert from "node:assert/strict";
import test from "node:test";
import { flightCircleServiceUrl, flightCircleShopUrl, parseMetaProducts } from "../src/lib/flight-circle.ts";

test("Colin's Meta cart keeps both mapped products and their quantities", () => {
  const products = new URLSearchParams("products=WCA-DF-POPULAR%3A4%2CWCA-DF-INTRO%3A2");
  const { items, hasUnmatchedItems } = parseMetaProducts(products.get("products"));

  assert.equal(hasUnmatchedItems, false);
  assert.deepEqual(items.map(({ sku, quantity, url }) => [sku, quantity, url]), [
    ["WCA-DF-POPULAR", 4, `${flightCircleShopUrl}/4000031913`],
    ["WCA-DF-INTRO", 2, `${flightCircleShopUrl}/4000031907`]
  ]);
});

test("repeated SKU entries and legacy item IDs add to the selected quantity", () => {
  const { items, hasUnmatchedItems } = parseMetaProducts(["WCA-DF-EXTENDED:1", "4000031914:3"]);
  assert.equal(hasUnmatchedItems, false);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 4);
  assert.equal(items[0].url, `${flightCircleShopUrl}/4000031914`);
});

test("unmatched SKUs and malformed quantities do not mask valid selections", () => {
  const { items, hasUnmatchedItems } = parseMetaProducts("UNKNOWN:1,WCA-DF-INTRO:0,WCA-DF-POPULAR:1");
  assert.equal(hasUnmatchedItems, true);
  assert.deepEqual(items.map(({ sku }) => sku), ["WCA-DF-POPULAR"]);
});

test("services book their own Flight Circle items", () => {
  const expected = {
    "intro-flight-experience": "4000031907",
    "intro-flight-experience-most-popular": "4000031913",
    "extended-flight-experience": "4000031914",
    "10-hour-flight-block": "4000031908",
    "20-hour-flight-block": "4000031917",
    "wright-coast-aviation-t-shirt": "4000038669",
    "wright-coast-aviation-tank-top": "4000038670",
    "wright-coast-aviation-hoodie": "4000038674"
  };

  for (const [slug, id] of Object.entries(expected)) {
    assert.equal(flightCircleServiceUrl(slug), `${flightCircleShopUrl}/${id}`);
  }

  assert.equal(flightCircleServiceUrl("another-service"), undefined);
});
