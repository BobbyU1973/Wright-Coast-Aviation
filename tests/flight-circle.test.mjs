import assert from "node:assert/strict";
import test from "node:test";
import {
  flightCircleServiceUrl,
  flightCircleShopUrl,
  flightCircleTrainingOffer,
  parseMetaProducts
} from "../src/lib/flight-circle.ts";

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

test("routes the full Meta catalog and keeps Discovery Flight Video as an add-on", () => {
  const expected = [
    ["WCA-DF-INTRO", "4000031907", "$179"],
    ["WCA-DF-POPULAR", "4000031913", "$219"],
    ["WCA-DF-EXTENDED", "4000031914", "$259"],
    ["WCA-DF-VIDEO", undefined, "$49"],
    ["WCA-SPORT-FULL", "4000039358", "$3,855"],
    ["WCA-PRIVATE-FULL", "4000039359", "$5,200"],
    ["WCA-SPORT-SPRINT", "4000039360", "$1,590"],
    ["WCA-PRIVATE-SPRINT", "4000039361", "$2,630"],
    ["WCA-BLOCK-10", "4000031908", "$1,900"],
    ["WCA-BLOCK-15", "4000038651", "$2,775"],
    ["WCA-BLOCK-20", "4000031917", "$3,700"],
    ["WCA-TEE", "4000038669", "$25"],
    ["WCA-TANK", "4000038670", "$25"],
    ["WCA-HOODIE", "4000038674", "$50"]
  ];
  const query = expected.map(([sku], index) => `${sku}:${index + 1}`).join(",");
  const { items, hasUnmatchedItems } = parseMetaProducts(query);

  assert.equal(hasUnmatchedItems, false);
  assert.deepEqual(
    items.map(({ sku, url, price, quantity }) => [sku, url, price, quantity]),
    expected.map(([sku, id, price], index) => [
      sku,
      id ? `${flightCircleShopUrl}/${id}` : undefined,
      price,
      index + 1
    ])
  );
  assert.equal(items.find((item) => item.sku === "WCA-DF-VIDEO")?.kind, "addon");
});

test("services book their own Flight Circle items", () => {
  const expected = {
    "intro-flight-experience": "4000031907",
    "intro-flight-experience-most-popular": "4000031913",
    "extended-flight-experience": "4000031914",
    "10-hour-flight-block": "4000031908",
    "15-hour-flight-block": "4000038651",
    "20-hour-flight-block": "4000031917",
    "sport-pilot-full-dual-intensive": "4000039358",
    "private-pilot-full-dual-intensive": "4000039359",
    "sport-pilot-requirements-sprint": "4000039360",
    "private-pilot-requirements-sprint": "4000039361",
    "wright-coast-aviation-t-shirt": "4000038669",
    "wright-coast-aviation-tank-top": "4000038670",
    "wright-coast-aviation-hoodie": "4000038674"
  };

  for (const [slug, id] of Object.entries(expected)) {
    assert.equal(flightCircleServiceUrl(slug), `${flightCircleShopUrl}/${id}`);
  }

  assert.deepEqual(flightCircleTrainingOffer("15-hour-flight-block"), {
    kind: "flight-block",
    url: `${flightCircleShopUrl}/4000038651`
  });
  assert.deepEqual(flightCircleTrainingOffer("sport-pilot-full-dual-intensive"), {
    kind: "training-package",
    url: `${flightCircleShopUrl}/4000039358`
  });
  assert.equal(flightCircleTrainingOffer("intro-flight-experience"), undefined);
  assert.equal(flightCircleServiceUrl("another-service"), undefined);
});
