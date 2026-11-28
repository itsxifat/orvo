"use client";

import { Star } from "lucide-react";
import SectionHead from "@/components/home/SectionHead";

function getInitials(name) {
  return (name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

// Reviews run as a hand-scrolled rail of rounded cards — no carousel chrome and
// nothing auto-advancing under the reader.
export default function Testimonials({ testimonials = [] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-12 md:py-20">
      <div className="container-custom">
        {/* No average and no "verified" stamp: these are quotes the shop
            chose to show, not a review system, so they are presented as such. */}
        <SectionHead title="Worn and rated" />
      </div>

      {/* Snapped, so a flick lands on a card instead of halfway between two.
          The cards are sized to leave the next one visibly peeking. */}
      <div className="rail scrollbar-hide gap-4 px-5 sm:px-8 md:gap-5 lg:px-10">
          {testimonials.map((t, i) => (
            <figure
              key={t._id || i}
              className="flex w-[80vw] max-w-[380px] flex-col rounded-3xl bg-paper-pure p-6 shadow-soft sm:w-[380px] sm:p-7"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className={j < (t.rating || 5) ? "fill-beam text-beam" : "fill-haze-dark text-haze-dark"}
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-[15px] leading-[1.65] text-ink/80 sm:mt-5 sm:text-[16px]">
                {t.text}
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 sm:mt-7">
                <span className="w-11 h-11 rounded-full bg-beam text-ink flex items-center justify-center text-[14px] font-semibold shrink-0">
                  {getInitials(t.name)}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-ink truncate">{t.name}</span>
                  {t.location && <span className="block text-[13px] text-smoke truncate">{t.location}</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        {/* Tail spacer so the last card can clear the right edge */}
        <span className="w-1 shrink-0" aria-hidden />
      </div>
    </section>
  );
}
