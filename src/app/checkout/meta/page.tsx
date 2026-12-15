import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ButtonAnchor } from "@/components/site/button-anchor";
import { ButtonLink } from "@/components/site/button-link";
import { parseMetaProducts } from "@/lib/flight-circle";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wright Coast Aviation Shop Selections",
  robots: { index: false, follow: false }
};

export default async function MetaCheckoutPage({
  searchParams
}: {
  searchParams: Promise<{ products?: string | string[]; coupon?: string | string[] }>;
}) {
  const { products, coupon } = await searchParams;
  const { items, hasUnmatchedItems } = parseMetaProducts(products);
  const couponCode = typeof coupon === "string" ? coupon.trim().slice(0, 80) : "";
  const [first] = items;
  const hasDiscoveryFlight = items.some((item) => item.kind === "discovery");

  if (first?.url && items.length === 1 && first.quantity === 1 && !hasUnmatchedItems && !couponCode) {
    redirect(first.url);
  }

  return (
    <main className="container-page max-w-3xl py-16">
      <h1 className="text-4xl font-bold">Your shop selections</h1>

      {items.length > 0 ? (
        <>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Flight Circle handles bookings and purchases separately. Use the links below to
            continue. For help with several items or reservations, call{" "}
            <a href={siteConfig.phoneHref} className="focus-ring font-bold underline">
              {siteConfig.phone}
            </a>.
          </p>
          {couponCode ? (
            <p className="mt-4 rounded-[8px] border border-[var(--line)] bg-white p-4">
              Enter coupon <strong className="break-all">{couponCode}</strong> in
              Flight Circle to check whether it applies.
            </p>
          ) : null}
          <ul className="mt-8 space-y-4">
            {items.map((item) => (
              <li
                key={item.sku}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-[var(--line)] bg-white p-5"
              >
                <div>
                  <h2 className="text-xl font-bold">{item.name}</h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    From {item.price} · Requested quantity {item.quantity}
                  </p>
                </div>
                {item.url ? (
                  <ButtonAnchor href={item.url}>
                    {item.kind === "discovery" ? "Book" : "Buy"} {item.name}
                  </ButtonAnchor>
                ) : item.kind === "addon" ? (
                  <div className="w-full space-y-3 text-[var(--muted)]">
                    <p>Select Discovery Flight Video as an add-on when you book your discovery flight in Flight Circle.</p>
                    {hasDiscoveryFlight ? null : (
                      <ButtonLink href="/services">Choose a discovery flight</ButtonLink>
                    )}
                  </div>
                ) : (
                  <div className="w-full space-y-3 text-[var(--muted)]">
                    <p>Contact Wright Coast Aviation for availability and purchase options for this item.</p>
                    <ButtonLink href="/contact">Contact Wright Coast Aviation</ButtonLink>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {hasUnmatchedItems ? (
            <p className="mt-5 text-[var(--muted)]">
              Some selections could not be matched.{" "}
              <a href={siteConfig.phoneHref} className="focus-ring font-bold underline">
                Call us at {siteConfig.phone}
              </a>{" "}
              for help.
            </p>
          ) : null}
        </>
      ) : (
        <>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Browse Wright Coast Aviation’s flights, training packages, and apparel.
          </p>
          <ButtonLink href="/services" className="mt-6">Browse flights and apparel</ButtonLink>
        </>
      )}
    </main>
  );
}
