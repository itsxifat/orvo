"use client";

import Link from "next/link";
import { Truck, RefreshCw, ArrowUpRight } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import { deliveryHeadline } from "@/lib/delivery";

// The strip above the navbar.
//
// Not a marquee and not a sentence on a coloured band — nothing moves, and
// there is nothing to wait for. Three standing promises sit as pills, each one
// a link to the page that actually answers it, so the strip earns its space
// instead of decorating it. The navbar slides it out of view as soon as you
// scroll, so it is only ever present at the top of the page.
//
// When staff switch on an announcement in the ERP (Website → Settings) it takes
// over the whole strip as a single yellow pill — a real message reads
// differently from the standing promises.


function Pill({ Icon, label, href, className = "" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 rounded-full border border-haze-dark bg-paper-pure/70 pl-2.5 pr-4 py-1.5 text-[13px] font-medium text-ink/75 hover:text-ink hover:border-ink/25 hover:bg-paper-pure transition-colors duration-fast ease-swift ${className}`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
        {Icon ? (
          <Icon size={15} strokeWidth={1.75} className="text-ink/60" />
        ) : (
          <span className="h-2 w-2 rounded-full bg-beam" />
        )}
      </span>
      {label}
    </Link>
  );
}

export default function TopStrip({ text, link }) {
  const { settings } = useSettings();

  // A merchant announcement replaces the promises entirely.
  if (text) {
    const body = (
      <>
        <span className="w-2 h-2 rounded-full bg-ink/70 shrink-0" />
        <span className="truncate">{text}</span>
        {link && (
          <ArrowUpRight
            size={15}
            strokeWidth={2.4}
            className="shrink-0 transition-transform duration-base ease-swift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        )}
      </>
    );

    const cls =
      "group inline-flex items-center gap-2.5 rounded-full bg-beam text-ink px-5 py-1.5 text-[14px] font-semibold max-w-full";

    return (
      <div className="h-12 bg-paper flex items-center justify-center px-5">
        {link ? (
          <Link href={link} className={`${cls} hover:bg-beam-dark transition-colors`}>
            {body}
          </Link>
        ) : (
          <span className={cls}>{body}</span>
        )}
      </div>
    );
  }

  // Only what the ERP says (lib/delivery.js): the free-delivery rule or cash on
  // delivery while they are switched on, and links to the policies that hold
  // the details — no number the ERP does not have.
  const delivery = deliveryHeadline(settings);
  const promises = [
    delivery && { Icon: Truck, label: delivery, href: "/shipping" },
    { Icon: RefreshCw, label: "Returns & exchanges", href: "/returns" },
    { Icon: null, label: "New arrivals", href: "/shop?newArrival=true" },
  ].filter(Boolean);

  return (
    <div className="h-12 bg-paper flex items-center justify-center px-5">
      <div className="flex items-center gap-2">
        {promises.map(({ Icon, label, href }, i) => (
          <Pill
            key={href}
            Icon={Icon}
            label={label}
            href={href}
            // Only the first promise survives on a phone — three pills will not
            // fit, and the delivery promise is the one worth the space.
            className={i === 0 ? "" : "hidden md:inline-flex"}
          />
        ))}
      </div>
    </div>
  );
}
