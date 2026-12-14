export const flightCircleShopUrl = "https://www.flightcircle.com/shop/80c1316b45c4";

const discoveryFlights = [
  {
    sku: "WCA-DF-INTRO",
    slug: "intro-flight-experience",
    itemId: "4000031907",
    name: "Intro Flight Experience",
    price: "$179"
  },
  {
    sku: "WCA-DF-POPULAR",
    slug: "intro-flight-experience-most-popular",
    itemId: "4000031913",
    name: "Intro Flight Experience – Most Popular",
    price: "$219"
  },
  {
    sku: "WCA-DF-EXTENDED",
    slug: "extended-flight-experience",
    itemId: "4000031914",
    name: "Extended Flight Experience",
    price: "$259"
  }
] as const;

const itemIdsByServiceSlug = new Map<string, string>([
  ...discoveryFlights.map(({ slug, itemId }) => [slug, itemId] as const),
  ["10-hour-flight-block", "4000031908"],
  ["20-hour-flight-block", "4000031917"],
  ["wright-coast-aviation-t-shirt", "4000038669"],
  ["wright-coast-aviation-tank-top", "4000038670"],
  ["wright-coast-aviation-hoodie", "4000038674"]
]);

function itemUrl(itemId: string) {
  return `${flightCircleShopUrl}/${itemId}`;
}

export function flightCircleServiceUrl(slug: string) {
  const itemId = itemIdsByServiceSlug.get(slug);
  return itemId ? itemUrl(itemId) : undefined;
}

type DiscoveryFlight = (typeof discoveryFlights)[number];
type MetaBookingItem = DiscoveryFlight & { quantity: number; url: string };

export function parseMetaProducts(products: string | string[] | undefined) {
  const items = new Map<string, MetaBookingItem>();
  let hasUnmatchedItems = false;

  if (products) {
    const entries = [products].flat().flatMap((value) => value.split(","));

    for (const entry of entries) {
      const match = /^([\w-]+):([1-9]\d*)$/.exec(entry.trim());
      const sku = match?.[1].toUpperCase();
      // Keep the original Flight Circle IDs working for existing links.
      const flight = discoveryFlights.find((item) => item.sku === sku || item.itemId === sku);
      const quantity = Number(match?.[2]) + (items.get(flight?.sku ?? "")?.quantity ?? 0);

      if (!flight || !Number.isSafeInteger(quantity)) {
        hasUnmatchedItems = true;
        continue;
      }

      items.set(flight.sku, { ...flight, quantity, url: itemUrl(flight.itemId) });
    }
  }

  return { items: [...items.values()], hasUnmatchedItems };
}
