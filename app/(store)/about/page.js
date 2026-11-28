import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

// The title takes the shop's name from the layout's template (the ERP's
// Website → Settings); the canonical address and share text come with it
// (lib/seo.js).
export const metadata = pageMetadata({
  title: "About us",
  description: "Learn about Orvo — our story, our values, and the everyday clothing we make for Bangladesh.",
  path: "/about",
});

const VALUES = [
  {
    title: "Quality first",
    desc: "Every piece in our collection is carefully selected and quality-checked before it reaches your wardrobe. We believe great clothing should last.",
  },
  {
    title: "Timeless design",
    desc: "We curate styles that transcend seasons — classic silhouettes with a modern sensibility that works for every occasion.",
  },
  {
    title: "Inclusive fashion",
    desc: "From toddlers to adults, Orvo dresses every member of the family with the same commitment to style, comfort, and quality.",
  },
  {
    title: "Rooted in Bangladesh",
    desc: "Proudly Bangladeshi, we understand our customer's lifestyle, climate, and taste. Every collection is designed with you in mind.",
  },
];

// Only figures the shop states elsewhere (the Terms' delivery coverage) or that
// describe the shop itself. Counts of customers and products were removed: the
// catalogue did not back "500+ products", and nothing backed "5,000+".
const FACTS = [
  { value: "64", label: "Districts we deliver to" },
  { value: "2022", label: "Founded" },
];

export default function AboutPage() {
  return (
    <div className="pb-12 md:pb-20">
      {/* Hero */}
      <section className="container-custom pt-2 md:pt-4">
        <div className="card-dark px-6 py-14 sm:px-12 md:rounded-5xl md:py-20 lg:px-16 lg:py-24">
          <p className="text-[13px] font-medium text-white/55">Our story</p>
          <h1 className="mt-4 max-w-[14ch] text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-paper-pure">
            Dressed for <span className="text-beam">every moment</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-white/60 md:text-[18px]">
            Orvo was born from a simple belief — that everyone deserves to look and feel their best, every single day.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="container-custom py-12 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-16">
          <div>
            <p className="text-[13px] font-medium text-smoke">Who we are</p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              Considered, everyday clothing, made for Bangladesh
            </h2>
            <div className="mt-6 max-w-[60ch] space-y-4 text-[16px] leading-relaxed text-ink/70">
              <p>
                Orvo started as a passion project — a small team in Dhaka who believed that quality, stylish clothing shouldn&apos;t be a luxury reserved for the few.
              </p>
              <p>
                We&apos;ve built our brand around the idea that clothing tells a story. Every fabric, every cut, and every stitch is chosen with intention — to help our customers feel confident and express who they are.
              </p>
              <p>Today, we deliver across all 64 districts of Bangladesh.</p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4">
            {FACTS.map(({ value, label }) => (
              <div key={label} className="card-quiet p-6">
                <dt className="text-[13px] text-smoke">{label}</dt>
                <dd className="mt-2 text-[36px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="container-custom">
        <h2 className="section-title">What we stand for</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
          {VALUES.map(({ title, desc }, i) => (
            <div key={title} className="card-quiet p-6 sm:p-7">
              <p className="index-mark">0{i + 1}</p>
              <h3 className="mt-4 text-[18px] font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-smoke">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="container-custom pt-12 md:pt-20">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.02em] text-ink">Ready to explore?</h2>
            <p className="mt-2 max-w-[48ch] text-[15px] text-smoke">
              Discover our latest collections and find pieces that speak to your style.
            </p>
          </div>
          <Link href="/shop" className="btn-beam group/cta shrink-0">
            Shop the collection
            <ArrowUpRight
              size={17}
              strokeWidth={2.2}
              className="transition-transform duration-base ease-swift group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
