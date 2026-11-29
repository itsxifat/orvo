"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

// The homepage hero.
//
// ─── One size per screen, whatever the count ────────────────────────────────
// One slide is a single full-width banner. Two or more become a full-width
// slider (arrows, dots, swipe) — every slide at the same shape, so adding or
// removing a slide never changes how the others are cut. Nothing auto-advances:
// a slide moves only when the visitor moves it.
//
// ─── What to upload (the ERP's Website → Hero slides, D-1052) ───────────────
//   screen                  │ artwork       │ shape
//   ────────────────────────┼───────────────┼──────
//   desktop (1024 px and up)│ 2400 × 1000   │ 12:5   required
//   tablet  (768–1023 px)   │ 2048 × 1024   │ 2:1    optional
//   mobile  (under 768 px)  │ 1080 × 1350   │ 4:5    optional
//
// ─── Why nothing is cropped ─────────────────────────────────────────────────
// The frame takes the shape of the artwork it shows. A tablet or mobile picture
// is used only when EVERY slide has one; otherwise that screen shows the desktop
// pictures at 12:5, whole. A mix would leave some slides cut to another shape.
//
// ─── Resolution ─────────────────────────────────────────────────────────────
// The ERP's largest size (xl, 2560 px) is asked for, resized here at quality 90,
// and each screen loads only its own picture (<picture> with media sources).

const SHAPES = {
  desktop: { width: 2400, height: 1000 },
  tablet: { width: 2048, height: 1024 },
  mobile: { width: 1080, height: 1350 },
};

const SIZES = "(max-width: 1680px) 100vw, 1680px";

// Shown until the admin uploads anything, so the homepage never opens on a hole.
function EmptyHero() {
  return (
    <section className="container-custom pb-4 pt-2 md:pt-4">
      <div className="relative flex aspect-[4/5] items-center overflow-hidden rounded-4xl bg-ink text-paper-pure sm:aspect-[16/10] md:aspect-[12/5] md:rounded-5xl">
        <div className="relative max-w-[640px] px-6 sm:px-12 lg:px-16">
          <h1
            className="animate-reveal text-[clamp(2.1rem,7vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            style={{ animationDelay: "70ms" }}
          >
            Considered clothing,{" "}
            <span className="relative inline-block">
              <span className="relative z-10">built to be worn</span>
              <span aria-hidden className="absolute bottom-[0.06em] left-0 right-0 h-[0.3em] rounded-full bg-beam" />
            </span>
          </h1>
          <div
            className="mt-7 flex animate-reveal flex-wrap items-center gap-3 md:mt-8"
            style={{ animationDelay: "140ms" }}
          >
            <Link href="/shop" className="btn-beam group/cta">
              Shop everything
              <ArrowUpRight
                size={17}
                strokeWidth={2.4}
                className="transition-transform duration-base ease-swift group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </Link>
            <Link href="/shop?newArrival=true" className="btn-invert-outline">
              New in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Which pictures this set of slides can use on each screen (see "Why nothing is cropped"). */
function artPlan(banners) {
  const tablet = banners.every((b) => b.imageTablet);
  const mobile = banners.every((b) => b.imageMobile);
  return {
    tablet,
    mobile,
    // Written out in full so Tailwind's scanner sees every class.
    frame: [
      mobile ? "aspect-[4/5]" : "aspect-[12/5]",
      tablet ? "md:aspect-[2/1]" : "md:aspect-[12/5]",
      "lg:aspect-[12/5]",
    ].join(" "),
  };
}

/** One slide's artwork: each screen downloads only the picture it shows. */
function SlideArt({ banner, plan, priority }) {
  const common = { alt: banner.alt || "", sizes: SIZES, quality: 90, priority };
  const desktop = getImageProps({ ...common, src: banner.imageDesktop, ...SHAPES.desktop }).props;
  const tablet = plan.tablet
    ? getImageProps({ ...common, src: banner.imageTablet, ...SHAPES.tablet }).props
    : null;
  const mobile = plan.mobile
    ? getImageProps({ ...common, src: banner.imageMobile, ...SHAPES.mobile, sizes: "100vw" }).props
    : null;
  // Without a tablet picture, the desktop one serves tablets too (from 768 px).
  const desktopFrom = plan.tablet ? 1024 : 768;
  const fallback = mobile || desktop;

  return (
    <picture>
      <source media={`(min-width: ${desktopFrom}px)`} srcSet={desktop.srcSet} sizes={desktop.sizes} />
      {tablet && <source media="(min-width: 768px)" srcSet={tablet.srcSet} sizes={tablet.sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element -- art direction needs <picture>; src, srcSet and alt come from next/image's getImageProps */}
      <img
        {...fallback}
        alt={banner.alt || ""}
        draggable={false}
        className="media-zoom absolute inset-0 h-full w-full object-cover"
      />
    </picture>
  );
}

function Slide({ banner, plan, priority, className = "", label }) {
  const href = banner.href && banner.href !== "/" ? banner.href : null;
  const frame = `group relative block w-full shrink-0 overflow-hidden bg-haze ${plan.frame} ${className}`;
  const art = <SlideArt banner={banner} plan={plan} priority={priority} />;

  if (!href) {
    return (
      <div className={frame} aria-roledescription={label ? "slide" : undefined} aria-label={label}>
        {art}
      </div>
    );
  }
  return (
    <Link
      href={href}
      className={frame}
      aria-label={banner.alt || label || undefined}
      aria-roledescription={label ? "slide" : undefined}
    >
      {art}
      {/* Affordance that the slide is clickable, without covering the artwork.
          Present at all times on touch, revealed by the pointer on a mouse. */}
      <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper-pure/90 text-ink backdrop-blur transition-[opacity,transform] duration-base ease-swift can-hover:translate-y-1 can-hover:opacity-0 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100">
        <ArrowUpRight size={19} strokeWidth={2.2} />
      </span>
    </Link>
  );
}

/* ── Two or more: a full-width slider ─────────────────────────────────────── */
function Slider({ banners, plan }) {
  const railRef = useRef(null);
  const [active, setActive] = useState(0);
  const count = banners.length;

  // The slide whose left edge is closest to the rail's left edge is the one in view.
  const syncActive = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const origin = rail.getBoundingClientRect().left;
    let closest = 0;
    let best = Infinity;
    Array.from(rail.children).forEach((slide, i) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - origin);
      if (distance < best) {
        best = distance;
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncActive);
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", onScroll);
    };
  }, [syncActive]);

  const goTo = (i) => {
    const rail = railRef.current;
    const target = rail?.children?.[(i + count) % count];
    if (!rail || !target) return;
    // Scroll the rail itself, so the page never moves vertically under the reader.
    rail.scrollTo({ left: target.offsetLeft - rail.offsetLeft, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper-pure/90 text-ink shadow-soft backdrop-blur transition-colors duration-fast ease-swift hover:bg-paper-pure md:flex";

  return (
    <div aria-roledescription="carousel" aria-label="Featured">
      <div className="relative overflow-hidden rounded-3xl md:rounded-4xl">
        <div ref={railRef} className="rail" style={{ scrollPaddingLeft: 0 }}>
          {banners.map((banner, i) => (
            <Slide
              key={banner._id || i}
              banner={banner}
              plan={plan}
              priority={i === 0}
              label={`${i + 1} of ${count}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous slide" className={`${arrow} left-4`}>
          <ChevronLeft size={20} strokeWidth={2.2} />
        </button>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="Next slide" className={`${arrow} right-4`}>
          <ChevronRight size={20} strokeWidth={2.2} />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5">
        {banners.map((banner, i) => (
          <button
            key={banner._id || i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={active === i}
            className="flex h-6 items-center px-0.5"
          >
            <span
              className={`h-1.5 rounded-full transition-colors duration-base ease-swift ${
                active === i ? "w-6 bg-ink" : "w-1.5 bg-ink/20"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HeroBanners({ banners = [], title = "" }) {
  // Only slides that have their desktop artwork, the one picture every slide needs.
  const live = banners.filter((b) => b?.imageDesktop);
  if (live.length === 0) return <EmptyHero />;
  const plan = artPlan(live);

  return (
    <section className="container-custom pb-4 pt-2 md:pt-4">
      {/* The banners are pictures, so the page's headline is given to readers
          and search engines here. */}
      {title && <h1 className="sr-only">{title}</h1>}
      {live.length === 1 ? (
        <Slide banner={live[0]} plan={plan} priority className="rounded-3xl md:rounded-4xl" />
      ) : (
        <Slider banners={live} plan={plan} />
      )}
    </section>
  );
}
