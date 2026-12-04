const shopUrl = "https://www.flightcircle.com/shop/80c1316b45c4";

// Use these IDs as the Meta catalog SKUs to link directly to each flight.
const flightIds = new Set([
  "4000031907", // Intro
  "4000031913", // Most Popular
  "4000031914" // Extended
]);

export function GET(request: Request) {
  const products = new URL(request.url).searchParams.getAll("products");
  // Meta sends SKU:quantity pairs. Flight Circle's direct links select one tier.
  const sku = products.length === 1
    ? /^([^,:]+):[1-9]\d*$/.exec(products[0])?.[1]
    : undefined;
  const location = sku && flightIds.has(sku) ? `${shopUrl}/${sku}` : shopUrl;

  // Flight Circle handles reservations and coupon entry in its own checkout.
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer"
    }
  });
}
