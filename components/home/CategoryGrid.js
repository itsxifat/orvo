import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { shouldUnoptimizeImage } from "@/lib/utils";
import SectionHead from "@/components/home/SectionHead";
import Reveal from "@/components/motion/Reveal";

// Collections.
//
// Desktop keeps the three tall panels side by side — they are the most
// atmospheric thing on the page and they deserve the room.
//
// A phone gets a rail instead. Stacked, those same panels were 4:5 each, so
// three collections cost three screens of scrolling to see three names. As a
// rail they cost one thumb movement, the next panel peeks at the edge to say
// there is more, and the panels can stay tall and photographic instead of
// being squashed into letterboxes to fit.

function CategoryPanel({ cat, priority = false, className = "" }) {
  return (
    <Link
      href={`/shop?category=${cat.slug}`}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-4xl bg-ink transition-shadow duration-slow ease-swift hover:shadow-lift ${className}`}
    >
      {cat.image ? (
        <Image quality={90}
          src={cat.image}
          alt={cat.name}
          fill
          priority={priority}
          unoptimized={shouldUnoptimizeImage(cat.image)}
          className="media-zoom object-cover"
          sizes="(max-width: 768px) 80vw, 33vw"
        />
      ) : (
        <div className="absolute inset-0 bg-ink-soft" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

      <div className="relative p-5 md:p-6">
        {cat.description && (
          <p className="mb-1.5 line-clamp-1 text-[13px] text-white/60">{cat.description}</p>
        )}
        <div className="flex items-end justify-between gap-4">
          <h3 className="text-[clamp(1.5rem,5vw,2.3rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-paper-pure">
            {cat.name}
          </h3>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper-pure/95 text-ink backdrop-blur transition-colors duration-base ease-swift group-hover:bg-beam">
            <ArrowUpRight size={19} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </Link>
  );
}

// One collection on a tablet or desktop. Stretched across the full page width
// at 4:5, a single panel became ~1,700px of one photograph — two screens of
// "Mens" before the first product. Here the photo keeps its own proportions in
// a column of about 40%, and the name, the line about it and the way in get the
// rest of the card.
function SingleCollection({ cat }) {
  return (
    <Link
      href={`/shop?category=${cat.slug}`}
      className="group grid overflow-hidden rounded-4xl bg-paper-pure shadow-soft transition-shadow duration-slow ease-swift hover:shadow-lift sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:rounded-5xl"
    >
      <div className="flex flex-col justify-center gap-6 p-8 lg:p-12">
        <div>
          <h3 className="text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.03em] text-ink">
            {cat.name}
          </h3>
          {cat.description && (
            <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-smoke">{cat.description}</p>
          )}
        </div>
        <span className="btn-beam self-start">
          Shop {cat.name}
          <ArrowUpRight
            size={17}
            strokeWidth={2.2}
            className="transition-transform duration-base ease-swift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden bg-haze">
        {cat.image ? (
          <Image quality={90}
            src={cat.image}
            alt={cat.name}
            fill
            priority
            unoptimized={shouldUnoptimizeImage(cat.image)}
            className="media-zoom object-cover"
            sizes="(max-width: 1680px) 40vw, 670px"
          />
        ) : (
          <div className="absolute inset-0 bg-ink-soft" />
        )}
      </div>
    </Link>
  );
}

export default function CategoryGrid({ categories = [] }) {
  if (categories.length === 0) return null;

  const many = categories.length > 1;

  if (!many) {
    const [cat] = categories;
    return (
      <section className="container-custom py-12 md:py-20">
        <SectionHead title="Collections" href="/shop" />
        {/* A phone keeps the photographic panel, which already fits the screen. */}
        <CategoryPanel cat={cat} priority className="aspect-[4/5] w-full sm:hidden" />
        <Reveal className="hidden sm:block">
          <SingleCollection cat={cat} />
        </Reveal>
      </section>
    );
  }

  return (
    <section className="container-custom py-12 md:py-20">
      <SectionHead title="Collections" href="/shop" />

      {/* Phone — a rail. */}
      <div className="rail bleed gap-3 pb-1 sm:hidden">
        {categories.map((cat, i) => (
          <CategoryPanel
            key={cat._id || i}
            cat={cat}
            priority={i === 0}
            className="aspect-[4/5] w-[78%] max-w-[340px]"
          />
        ))}
      </div>

      {/* Tablet and up — the panels side by side. Two collections go square
          on a desktop so each one stays inside a screen. */}
      <div
        className={`hidden gap-4 sm:grid md:gap-5 ${
          categories.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
        }`}
      >
        {categories.map((cat, i) => (
          <Reveal key={cat._id || i} delay={i * 70}>
            <CategoryPanel
              cat={cat}
              priority={i === 0}
              className={`aspect-[4/5] w-full ${categories.length === 2 ? "lg:aspect-square" : ""}`}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
