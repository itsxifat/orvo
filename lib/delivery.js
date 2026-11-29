import { formatPrice } from "@/lib/utils";

// Everything the storefront says about delivery and paying, read from the
// brand ERP's Website → Settings (lib/storefront.js → mapSite: `shipping` and
// `paymentGateways`). Nothing here is a number or a promise of its own: a fee,
// a free-delivery threshold or "cash on delivery" appears on the site only when
// the ERP has it switched on. Delivery times are not in the ERP, so the
// storefront does not state any outside the Terms.

export const ZONE_LABELS = {
  inside_dhaka: "Inside Dhaka",
  suburbs: "Dhaka suburbs",
  outside_dhaka: "Outside Dhaka",
};

/** The ERP's delivery and payment facts, or nothing where the ERP has none. */
export function deliveryFacts(site) {
  const shipping = site?.shipping || {};
  const threshold = Number(shipping.freeShippingThreshold);
  const freeOver = shipping.freeShippingEnabled && Number.isFinite(threshold) && threshold > 0 ? threshold : null;
  const zones = Object.entries(ZONE_LABELS)
    .map(([key, label]) => ({ key, label, fee: shipping.zones?.[key] }))
    .filter((z) => typeof z.fee === "number" && Number.isFinite(z.fee));
  return {
    zones,
    freeOver,
    cod: site?.paymentGateways?.cod?.enabled !== false,
    online: !!site?.paymentGateways?.sslcommerz?.enabled,
  };
}

/** The one-line delivery headline (top strip, footer), or null when the ERP offers neither. */
export function deliveryHeadline(site) {
  const { freeOver, cod } = deliveryFacts(site);
  if (freeOver) return `Free delivery over ${formatPrice(freeOver)}`;
  if (cod) return "Cash on delivery";
  return null;
}
