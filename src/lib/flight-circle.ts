export const flightCircleShopUrl = "https://www.flightcircle.com/shop/80c1316b45c4";

type CatalogProduct = {
  sku: string;
  name: string;
  price: string;
  slug?: string;
} & (
  | { kind: "discovery" | "flight-block" | "training-package" | "apparel"; itemId: string }
  | { kind: "addon"; itemId?: never }
);

const catalog: CatalogProduct[] = [
  {
    sku: "WCA-DF-INTRO",
    kind: "discovery",
    slug: "intro-flight-experience",
    itemId: "4000031907",
    name: "Intro Flight Experience",
    price: "$179"
  },
  {
    sku: "WCA-DF-POPULAR",
    kind: "discovery",
    slug: "intro-flight-experience-most-popular",
    itemId: "4000031913",
    name: "Intro Flight Experience – Most Popular",
    price: "$219"
  },
  {
    sku: "WCA-DF-EXTENDED",
    kind: "discovery",
    slug: "extended-flight-experience",
    itemId: "4000031914",
    name: "Extended Flight Experience",
    price: "$259"
  },
  {
    sku: "WCA-DF-VIDEO",
    kind: "addon",
    name: "Discovery Flight Video",
    price: "$49"
  },
  {
    sku: "WCA-SPORT-FULL",
    kind: "training-package",
    slug: "sport-pilot-full-dual-intensive",
    itemId: "4000039358",
    name: "Sport Pilot Full Dual Intensive",
    price: "$3,855"
  },
  {
    sku: "WCA-PRIVATE-FULL",
    kind: "training-package",
    slug: "private-pilot-full-dual-intensive",
    itemId: "4000039359",
    name: "Private Pilot Full Dual Intensive",
    price: "$5,200"
  },
  {
    sku: "WCA-SPORT-SPRINT",
    kind: "training-package",
    slug: "sport-pilot-requirements-sprint",
    itemId: "4000039360",
    name: "Sport Pilot Requirements Sprint",
    price: "$1,590"
  },
  {
    sku: "WCA-PRIVATE-SPRINT",
    kind: "training-package",
    slug: "private-pilot-requirements-sprint",
    itemId: "4000039361",
    name: "Private Pilot Requirements Sprint",
    price: "$2,630"
  },
  {
    sku: "WCA-BLOCK-10",
    kind: "flight-block",
    slug: "10-hour-flight-block",
    itemId: "4000031908",
    name: "10 Hour Flight Block",
    price: "$1,900"
  },
  {
    sku: "WCA-BLOCK-15",
    kind: "flight-block",
    slug: "15-hour-flight-block",
    itemId: "4000038651",
    name: "15 Hour Flight Block",
    price: "$2,775"
  },
  {
    sku: "WCA-BLOCK-20",
    kind: "flight-block",
    slug: "20-hour-flight-block",
    itemId: "4000031917",
    name: "20 Hour Flight Block",
    price: "$3,700"
  },
  {
    sku: "WCA-TEE",
    kind: "apparel",
    slug: "wright-coast-aviation-t-shirt",
    itemId: "4000038669",
    name: "Wright Coast Aviation T-Shirt",
    price: "$25"
  },
  {
    sku: "WCA-TANK",
    kind: "apparel",
    slug: "wright-coast-aviation-tank-top",
    itemId: "4000038670",
    name: "Wright Coast Aviation Tank Top",
    price: "$25"
  },
  {
    sku: "WCA-HOODIE",
    kind: "apparel",
    slug: "wright-coast-aviation-hoodie",
    itemId: "4000038674",
    name: "Wright Coast Aviation Hoodie",
    price: "$50"
  }
];

function itemUrl(itemId: string) {
  return `${flightCircleShopUrl}/${itemId}`;
}

export function flightCircleServiceUrl(slug: string) {
  const itemId = catalog.find((item) => item.slug === slug)?.itemId;
  return itemId ? itemUrl(itemId) : undefined;
}

export function flightCircleTrainingOffer(slug: string) {
  const item = catalog.find((product) => product.slug === slug);
  if (item?.kind === "flight-block" || item?.kind === "training-package") {
    return { kind: item.kind, url: itemUrl(item.itemId) };
  }
}

type MetaBookingItem = CatalogProduct & { quantity: number; url?: string };

export function parseMetaProducts(products: string | string[] | undefined) {
  const items = new Map<string, MetaBookingItem>();
  let hasUnmatchedItems = false;

  if (products) {
    const entries = [products].flat().flatMap((value) => value.split(","));

    for (const entry of entries) {
      const match = /^([\w-]+):([1-9]\d*)$/.exec(entry.trim());
      const sku = match?.[1].toUpperCase();
      // Keep the original Flight Circle IDs working for existing links.
      const product = sku ? catalog.find((item) => item.sku === sku || item.itemId === sku) : undefined;
      const quantity = Number(match?.[2]) + (items.get(product?.sku ?? "")?.quantity ?? 0);

      if (!product || !Number.isSafeInteger(quantity)) {
        hasUnmatchedItems = true;
        continue;
      }

      items.set(product.sku, {
        ...product,
        quantity,
        url: product.itemId ? itemUrl(product.itemId) : undefined
      });
    }
  }

  return { items: [...items.values()], hasUnmatchedItems };
}
