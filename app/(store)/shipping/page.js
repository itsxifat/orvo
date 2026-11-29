import Link from "next/link";
import { Banknote, CreditCard, Truck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { getSite } from "@/lib/storefront";
import { formatPrice } from "@/lib/utils";
import { deliveryFacts } from "@/lib/delivery";

// The top strip's delivery line and the footer link here. Every fact on this
// page is the ERP's own (Website → Settings → shipping and payments, read
// through lib/delivery.js): the zones and their fees, the free-delivery rule
// and the ways to pay. Nothing is written in here that the ERP does not hold.
export const metadata = pageMetadata({
  title: "Shipping & delivery",
  description: "What delivery costs in each zone, when it is free, and the ways to pay.",
  path: "/shipping",
});

export const dynamic = "force-dynamic";

export default async function ShippingPage() {
  const site = await getSite();
  const { zones, freeOver, cod, online } = deliveryFacts(site);

  const glance = [
    freeOver
      ? { Icon: Truck, title: `Free over ${formatPrice(freeOver)}`, note: "delivery is free above this order total" }
      : { Icon: Truck, title: "Fee shown at checkout", note: "set by your delivery zone" },
    cod && { Icon: Banknote, title: "Cash on delivery", note: "pay when the parcel reaches you" },
    online && { Icon: CreditCard, title: "Pay online", note: "bKash, Nagad or a card" },
  ].filter(Boolean);

  let n = 0;
  const num = () => `${++n}.`;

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
          <ul className={`grid grid-cols-1 gap-3 ${glance.length === 3 ? "sm:grid-cols-3" : glance.length === 2 ? "sm:grid-cols-2" : ""}`}>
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
            <Section title={`${num()} What delivery costs`}>
              {zones.length > 0 && (
                <div className="overflow-hidden rounded-2xl border border-haze-dark">
                  <table className="w-full text-left text-[15px]">
                    <thead className="bg-haze text-[13px] text-smoke">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-medium">Delivery zone</th>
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
              )}
              <ul>
                <li>The fee for your address is shown at checkout, before you place the order.</li>
                {freeOver && <li>Delivery is free on orders over {formatPrice(freeOver)}.</li>}
              </ul>
            </Section>

            {(cod || online) && (
              <Section title={`${num()} Paying`}>
                <ul>
                  {cod && <li>Cash on delivery: pay the courier when the parcel arrives.</li>}
                  {online && <li>Online at checkout with bKash, Nagad or a card, through SSLCommerz.</li>}
                </ul>
              </Section>
            )}

            <Section title={`${num()} Following your order`}>
              <p>
                Signed in? Every order and where it has got to is under <Link href="/account/orders">My orders</Link>.
                Something to send back? See <Link href="/returns">Returns &amp; exchanges</Link>.
              </p>
            </Section>

            <p className="text-[14px] leading-relaxed text-ink/70">
              Delivery is also covered by our <Link href="/terms#shipping" className="text-signal hover:underline">Terms &amp; conditions</Link>.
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
