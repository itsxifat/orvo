import Link from "next/link";
import { Banknote, MapPin, Truck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/storefront";
import { formatPrice } from "@/lib/utils";

// The top strip's delivery promise and the footer both link here. Every figure
// on the page is the ERP's own (Website → Settings → shipping and payments);
// the coverage and the delivery-time wording are the Terms' (§4,
// app/(store)/terms). When either changes, change both.
export const metadata = pageMetadata({
  title: "Shipping & delivery",
  description: "Where Orvo delivers, what delivery costs in each zone, how long it takes, and how to pay on delivery.",
  path: "/shipping",
});

export const dynamic = "force-dynamic";

const ZONE_LABELS = {
  inside_dhaka: "Inside Dhaka",
  suburbs: "Dhaka suburbs",
  outside_dhaka: "Outside Dhaka",
};

export default async function ShippingPage() {
  const site = await getSite();
  const shipping = site?.shipping || {};
  const threshold = Number(shipping.freeShippingThreshold);
  const freeOver = shipping.freeShippingEnabled && Number.isFinite(threshold) && threshold > 0 ? threshold : null;
  const cod = site?.paymentGateways?.cod?.enabled !== false;
  const online = !!site?.paymentGateways?.sslcommerz?.enabled;

  const zones = Object.entries(ZONE_LABELS)
    .map(([key, label]) => ({ key, label, fee: shipping.zones?.[key] }))
    .filter((z) => Number.isFinite(z.fee));

  const glance = [
    { Icon: MapPin, title: "All 64 districts", note: "delivered across Bangladesh" },
    cod && { Icon: Banknote, title: "Cash on delivery", note: "pay when the parcel reaches you" },
    freeOver
      ? { Icon: Truck, title: `Free over ${formatPrice(freeOver)}`, note: "the fee is dropped at checkout" }
      : { Icon: Truck, title: "Fee shown at checkout", note: "set by your delivery zone" },
  ].filter(Boolean);

  return (
    <div className="min-h-screen">
      <div className="bg-paper border-b border-haze-dark py-14">
        <div className="container-custom">
          <p className="text-smoke text-[13px] font-medium mb-3">Policy</p>
          <h1 className="text-4xl md:text-5xl font-semibold text-ink">Shipping &amp; delivery</h1>
        </div>
      </div>

      <div className="container-custom py-14">
        <div className="max-w-3xl">
          <ul className={`grid grid-cols-1 gap-3 ${glance.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {glance.map(({ Icon, title, note }) => (
              <li key={title} className="card-quiet flex items-start gap-3.5 p-5 sm:flex-col sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beam">
                  <Icon size={18} strokeWidth={2} className="text-ink" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[17px] font-semibold tracking-[-0.02em] text-ink">{title}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-smoke">{note}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-12 space-y-10">
            <Section title="1. Where we deliver">
              <ul>
                <li>We deliver across all 64 districts of Bangladesh.</li>
              </ul>
            </Section>

            <Section title="2. What delivery costs">
              {zones.length > 0 ? (
                <div className="overflow-hidden rounded-2xl border border-haze-dark">
                  <table className="w-full text-left text-[15px]">
                    <thead className="bg-haze text-[13px] text-smoke">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-medium">Zone</th>
                        <th scope="col" className="px-4 py-3 text-right font-medium">Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {zones.map((z) => (
                        <tr key={z.key} className="border-t border-haze-dark">
                          <td className="px-4 py-3 text-ink">{z.label}</td>
                          <td className="px-4 py-3 text-right tabular-nums text-ink">{formatPrice(z.fee)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              <ul>
                <li>The fee for your address is shown at checkout, before you place the order.</li>
                {freeOver && <li>Delivery is free on orders over {formatPrice(freeOver)}.</li>}
              </ul>
            </Section>

            <Section title="3. How long it takes">
              <ul>
                <li>Standard delivery takes 3–7 business days depending on your location.</li>
                <li>Delivery times are estimates and are not guaranteed.</li>
              </ul>
            </Section>

            <Section title="4. Paying">
              <ul>
                {cod && <li>Cash on delivery is available: pay the courier when the parcel arrives.</li>}
                {online && <li>You can also pay online at checkout with bKash, Nagad or a card, through SSLCommerz.</li>}
              </ul>
            </Section>

            <Section title="5. Following your order">
              <p>
                Signed in? Every order and where it has got to is under <Link href="/account/orders">My orders</Link>.
                Something to send back? See <Link href="/returns">Returns &amp; exchanges</Link>.
              </p>
            </Section>

            <p className="text-[14px] leading-relaxed text-ink/70">
              These rules are part of our <Link href="/terms#shipping" className="text-signal hover:underline">Terms &amp; conditions</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-ink mb-4 pb-2 border-b border-haze-dark">{title}</h2>
      <div className="space-y-3 text-ink/70 text-[15px] leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:text-signal [&_a:hover]:underline">
        {children}
      </div>
    </section>
  );
}
